import json
import logging
from typing import List
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.ml.model_loader import get_model_instance
from app.ml.preprocessing import EXPECTED_FEATURES, EXPECTED_FRAMES
from app.core.database import SessionLocal
from app.learning.models import Lesson, Sign, PracticeAttempt
import numpy as np

logger = logging.getLogger("visionsign.ws.practice")

router = APIRouter(tags=["WebSockets"])

@router.websocket("/ws/practice/{lesson_id}")
async def websocket_practice(websocket: WebSocket, lesson_id: int):
    await websocket.accept()
    buffer: List[List[float]] = []
    model = get_model_instance()

    # Load target signs for lesson
    db = SessionLocal()
    target_signs = []
    try:
        lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
        if lesson and lesson.signs:
            target_signs = [s.label for s in lesson.signs]
    finally:
        db.close()

    target_label = target_signs[0] if target_signs else "HELLO"

    try:
        while True:
            raw_data = await websocket.receive_text()
            try:
                payload = json.loads(raw_data)
            except Exception:
                await websocket.send_json({"type": "error", "message": "Invalid JSON format."})
                continue

            if isinstance(payload, dict) and "target" in payload:
                target_label = payload["target"]

            # Keypoint parsing
            keypoint_frame = None
            if isinstance(payload, dict) and "keypoints" in payload:
                kp = payload["keypoints"]
                if isinstance(kp, list):
                    if len(kp) == EXPECTED_FEATURES and isinstance(kp[0], (int, float)):
                        keypoint_frame = [kp]
                    elif len(kp) > 0 and isinstance(kp[0], list):
                        keypoint_frame = kp

            if not keypoint_frame:
                keypoint_frame = [[0.0] * EXPECTED_FEATURES]

            for frame in keypoint_frame:
                if len(frame) == EXPECTED_FEATURES:
                    buffer.append(frame)
                    if len(buffer) > EXPECTED_FRAMES:
                        buffer.pop(0)

            if len(buffer) < EXPECTED_FRAMES:
                await websocket.send_json({
                    "type": "status",
                    "status": "buffering",
                    "frames": len(buffer),
                    "target": target_label
                })
            else:
                arr = np.array(buffer, dtype=np.float32)
                pred = model.predict_top_k(arr, k=3)
                predicted_label = pred["label"]
                confidence = pred["confidence"]

                # Evaluation
                is_correct = (predicted_label.upper() == target_label.upper())

                await websocket.send_json({
                    "type": "practice_result",
                    "correct": is_correct,
                    "target": target_label,
                    "prediction": predicted_label,
                    "confidence": confidence,
                    "xp": 10 if is_correct else 0,
                    "top_k": pred["top_k"]
                })

    except WebSocketDisconnect:
        logger.info(f"WebSocket /ws/practice/{lesson_id} client disconnected.")
    except Exception as e:
        logger.error(f"WebSocket practice error: {e}")
        try:
            await websocket.send_json({"type": "error", "message": str(e)})
        except Exception:
            pass

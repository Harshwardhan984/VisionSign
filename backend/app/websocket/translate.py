import json
import logging
from typing import List
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.ml.model_loader import get_model_instance
from app.ml.preprocessing import EXPECTED_FEATURES, EXPECTED_FRAMES
import numpy as np

logger = logging.getLogger("visionsign.ws.translate")

router = APIRouter(tags=["WebSockets"])

@router.websocket("/ws/translate")
async def websocket_translate(websocket: WebSocket):
    await websocket.accept()
    buffer: List[List[float]] = []
    model = get_model_instance()

    try:
        while True:
            raw_data = await websocket.receive_text()
            try:
                payload = json.loads(raw_data)
            except Exception:
                await websocket.send_json({"type": "error", "message": "Invalid JSON format."})
                continue

            # Check reset action
            if isinstance(payload, dict) and payload.get("action") == "reset":
                buffer.clear()
                await websocket.send_json({"type": "status", "status": "reset", "frames": 0})
                continue

            # Extract keypoints array
            keypoint_frame = None
            if isinstance(payload, dict) and "keypoints" in payload:
                keypoints_data = payload["keypoints"]
                # Can send 1 frame (1662 floats) or a batch of frames
                if isinstance(keypoints_data, list):
                    if len(keypoints_data) == EXPECTED_FEATURES and isinstance(keypoints_data[0], (int, float)):
                        keypoint_frame = [keypoints_data]
                    elif len(keypoints_data) > 0 and isinstance(keypoints_data[0], list):
                        keypoint_frame = keypoints_data
            elif isinstance(payload, list):
                if len(payload) == EXPECTED_FEATURES:
                    keypoint_frame = [payload]
                elif len(payload) > 0 and isinstance(payload[0], list):
                    keypoint_frame = payload

            if not keypoint_frame:
                # If dummy/empty frame or unrecognized frame format, synthesize neutral keypoint vector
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
                    "required": EXPECTED_FRAMES
                })
            else:
                try:
                    arr = np.array(buffer, dtype=np.float32)
                    prediction = model.predict_top_k(arr, k=3)
                    await websocket.send_json({
                        "type": "prediction",
                        "label": prediction["label"],
                        "confidence": prediction["confidence"],
                        "top_k": prediction["top_k"],
                        "model_version": prediction.get("model_version", "cnn_v1")
                    })
                except Exception as e:
                    logger.error(f"WebSocket translation inference error: {e}")
                    await websocket.send_json({
                        "type": "error",
                        "message": f"Model inference failure: {str(e)}"
                    })

    except WebSocketDisconnect:
        logger.info("WebSocket /ws/translate client disconnected.")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        try:
            await websocket.send_json({"type": "error", "message": f"WebSocket server error: {str(e)}"})
        except Exception:
            pass

# VisionSign Machine Learning Integration Guide

This guide explains step-by-step how to plug your trained CNN sign language recognition model into VisionSign.

---

## 1. Where to Place Your Trained Model File

Place your trained model binary inside the backend models directory:

```text
backend/models/asl_cnn_v1.onnx
```

Update your `.env` configuration:

```env
MODEL_PATH=models/asl_cnn_v1.onnx
MODEL_VERSION=asl_cnn_v1
```

---

## 2. Supported Model Formats

- **ONNX (`.onnx`)** (Recommended for production performance)
- **PyTorch (`.pt` / `.pth`)**
- **TensorFlow / Keras (`.h5` / SavedModel)**

---

## 3. Expected Model Input Contract

The ML pipeline strictly enforces a 2D temporal keypoint array:

```text
30 frames × 1662 keypoints
```

- Temporal frames: `30`
- Features per frame: `1662` (MediaPipe Holistic features: pose 132 + face 1404 + left hand 63 + right hand 63 = 1662 values)
- Tensor shape fed to model: `(1, 30, 1662)` or `(30, 1662)`
- Data type: `float32`

---

## 4. Expected Output Contract

The model output layer should produce Softmax probability distribution array over ASL classes.

Example output JSON:

```json
{
  "label": "HELLO",
  "confidence": 0.94,
  "top_k": [
    {"label": "HELLO", "confidence": 0.94},
    {"label": "THANK_YOU", "confidence": 0.03},
    {"label": "YES", "confidence": 0.01}
  ],
  "model_version": "asl_cnn_v1"
}
```

---

## 5. How Class Labels Are Configured

Class labels are listed in order matching your model's output index in `backend/app/ml/labels.py`:

```python
ASL_LABELS = [
    "HELLO",
    "THANK_YOU",
    "YES",
    "NO",
    "PLEASE",
    "GOOD_MORNING",
    "GOOD_NIGHT",
    "SORRY",
    "HELP",
    "WELCOME",
    "FOOD",
    "WATER",
    "HOME",
    "SCHOOL",
    "FRIEND"
]
```

---

## 6. How Preprocessing Works

Keypoints arriving at REST endpoints or WebSockets pass through `validate_and_preprocess_keypoints` (`backend/app/ml/preprocessing.py`):
1. Verifies temporal frames dimension equals 30.
2. Verifies feature dimension per frame equals 1662.
3. Rejects invalid matrix dimensions with HTTP 400 Bad Request.
4. Converts float matrix into `np.ndarray` of dtype `np.float32`.

---

## 7. How to Change Model Version

1. Save new model file, e.g. `backend/models/asl_cnn_v2.onnx`.
2. Update `.env`:
   ```env
   MODEL_PATH=models/asl_cnn_v2.onnx
   MODEL_VERSION=asl_cnn_v2
   ```
3. Restart FastAPI backend.

---

## 8. How to Test Your Model

Run backend unit tests:

```bash
cd backend
pytest tests/test_predict.py
```

Or execute a test request via curl:

```bash
curl -X POST http://localhost:8000/api/predict \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"keypoints": [[0.0...1662 floats...]*30]}'
```

---

## 9. How WebSockets Use the Model

1. Client opens connection to `/ws/translate` or `/ws/practice/{lesson_id}`.
2. WebSockets push keypoint frames into a rolling 30-frame buffer.
3. Once buffer holds 30 frames, `model.predict_top_k` runs inference without re-instantiating the model or saving raw video.

---

## 10. How to Replace the Placeholder Model

You do NOT need to modify any frontend or API route code!
Simply put your `.onnx` file in `backend/models/` and set `MODEL_PATH`. `CNNModel` in `backend/app/ml/model_loader.py` automatically detects the binary and loads it onto ONNX Runtime. If no binary is found, VisionSign automatically uses the `MockModel` placeholder so the application stays 100% runnable.

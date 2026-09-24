# VisionSign ML Models Directory

Place your trained ASL CNN model files in this directory.

Supported format example:
- `asl_cnn_v1.onnx`
- `asl_cnn_v1.h5` / `asl_cnn_v1.pt`

Expected Model Input Contract:
- Shape: 30 temporal frames × 1662 keypoint features per frame (`(30, 1662)` or `(1, 30, 1662)`)
- Data type: float32

Output Contract:
- Softmax probability distribution over ASL sign classes.

Configuration:
Update `MODEL_PATH` and `MODEL_VERSION` in your `.env` file to point to the active model file.
If no model file is found at `MODEL_PATH`, VisionSign automatically falls back to the high-performance mock/stub inference interface without breaking application flow.

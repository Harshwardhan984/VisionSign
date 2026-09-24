from typing import List, Dict, Any
from app.ml.preprocessing import validate_and_preprocess_keypoints
from app.ml.model_loader import get_model_instance

def predict_sign_from_keypoints(keypoints: List[List[float]]) -> Dict[str, Any]:
    """
    Validates keypoint dimensions (30x1662) and invokes active ML model.
    """
    processed_arr = validate_and_preprocess_keypoints(keypoints)
    model = get_model_instance()
    result = model.predict_top_k(processed_arr, k=3)
    return result

import numpy as np
from typing import List, Union
from fastapi import HTTPException, status

EXPECTED_FRAMES = 30
EXPECTED_FEATURES = 1662

def validate_and_preprocess_keypoints(keypoints: List[List[float]]) -> np.ndarray:
    """
    Validates input keypoints shape (30 x 1662) and converts to float32 numpy array.
    Raises HTTPException 400 Bad Request if dimensions are malformed.
    """
    if not isinstance(keypoints, list):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Keypoints must be provided as a 2D list of numbers [30][1662]."
        )
    
    num_frames = len(keypoints)
    if num_frames != EXPECTED_FRAMES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid temporal frames dimension: expected exactly {EXPECTED_FRAMES} frames, got {num_frames}."
        )

    for idx, frame in enumerate(keypoints):
        if not isinstance(frame, list) or len(frame) != EXPECTED_FEATURES:
            feature_len = len(frame) if isinstance(frame, list) else 0
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid feature dimension at frame index {idx}: expected exactly {EXPECTED_FEATURES} features, got {feature_len}."
            )

    try:
        arr = np.array(keypoints, dtype=np.float32)
        return arr
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Keypoints data could not be converted to float32 matrix: {str(e)}"
        )

from fastapi import APIRouter, Depends, status
from app.ml.schemas import KeypointPredictRequest, PredictionResponse
from app.ml.service import predict_sign_from_keypoints
from app.core.dependencies import get_current_user
from app.users.models import User

router = APIRouter(prefix="", tags=["ML Prediction"])

@router.post(
    "/predict", 
    response_model=PredictionResponse,
    summary="Predict ASL Sign",
    description="Accepts 30 frames x 1662 keypoints float matrix and returns predicted ASL label with top-k confidence scores."
)
def predict_sign(
    payload: KeypointPredictRequest,
    current_user: User = Depends(get_current_user)
):
    result = predict_sign_from_keypoints(payload.keypoints)
    return result

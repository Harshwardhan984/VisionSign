from pydantic import BaseModel, Field
from typing import List

class KeypointPredictRequest(BaseModel):
    keypoints: List[List[float]] = Field(
        ..., 
        description="2D array of temporal keypoints of shape 30 frames x 1662 features per frame"
    )

class TopKPrediction(BaseModel):
    label: str
    confidence: float

class PredictionResponse(BaseModel):
    label: str
    confidence: float
    top_k: List[TopKPrediction]
    model_version: str

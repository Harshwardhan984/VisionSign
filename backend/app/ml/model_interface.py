from abc import ABC, abstractmethod
from typing import List, Dict, Any
import numpy as np

class SignLanguageModel(ABC):

    @abstractmethod
    def load_model(self) -> bool:
        """Load the ML model into memory."""
        pass

    @abstractmethod
    def predict(self, input_data: np.ndarray) -> Dict[str, Any]:
        """
        Run inference on input data.
        Input shape expected: (30, 1662) or (1, 30, 1662)
        """
        pass

    @abstractmethod
    def predict_top_k(self, input_data: np.ndarray, k: int = 3) -> Dict[str, Any]:
        """
        Run inference and return top-k predicted classes with confidence scores.
        """
        pass

    @abstractmethod
    def health_check(self) -> Dict[str, Any]:
        """Check status of the model service."""
        pass

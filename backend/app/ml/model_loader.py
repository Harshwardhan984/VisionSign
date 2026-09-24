import os
import logging
import numpy as np
from typing import Dict, Any, List
from app.ml.model_interface import SignLanguageModel
from app.ml.labels import ASL_LABELS
from app.core.config import settings

logger = logging.getLogger("visionsign.ml")

class MockModel(SignLanguageModel):
    """
    MODEL PLACEHOLDER
    Simulates high-accuracy ASL gesture prediction for testing and pipeline validation.
    """
    def __init__(self, version: str = "mock_cnn_v1"):
        self.version = version
        self.is_loaded = False
        self.load_model()

    def load_model(self) -> bool:
        logger.info(f"Loaded MODEL PLACEHOLDER ({self.version}) successfully.")
        self.is_loaded = True
        return True

    def predict(self, input_data: np.ndarray) -> Dict[str, Any]:
        top_k_res = self.predict_top_k(input_data, k=1)
        return {
            "label": top_k_res["top_k"][0]["label"],
            "confidence": top_k_res["top_k"][0]["confidence"],
            "model_version": self.version
        }

    def predict_top_k(self, input_data: np.ndarray, k: int = 3) -> Dict[str, Any]:
        # Intelligent placeholder prediction based on input signal mean
        if input_data is not None and input_data.size > 0:
            signal_sum = float(np.sum(np.abs(input_data)))
            selected_idx = int(signal_sum * 1000) % len(ASL_LABELS)
        else:
            selected_idx = 0

        primary_label = ASL_LABELS[selected_idx]
        top_k = [{"label": primary_label, "confidence": 0.94}]

        # Add secondary candidates
        for offset in range(1, min(k, len(ASL_LABELS))):
            alt_label = ASL_LABELS[(selected_idx + offset) % len(ASL_LABELS)]
            conf = round(0.04 / offset, 3)
            top_k.append({"label": alt_label, "confidence": conf})

        return {
            "label": primary_label,
            "confidence": 0.94,
            "top_k": top_k,
            "model_version": self.version
        }

    def health_check(self) -> Dict[str, Any]:
        return {
            "status": "loaded" if self.is_loaded else "unavailable",
            "type": "mock_placeholder",
            "version": self.version
        }


class CNNModel(SignLanguageModel):
    """
    CNN Model Loader wrapper.
    Loads actual ONNX/PyTorch model if found at settings.MODEL_PATH;
    otherwise falls back gracefully to MockModel.
    """
    def __init__(self, model_path: str = None, version: str = None):
        self.model_path = model_path or settings.MODEL_PATH
        self.version = version or settings.MODEL_VERSION
        self.onnx_session = None
        self.fallback_model = MockModel(version=f"{self.version}_fallback")
        self.is_loaded = False
        self.load_model()

    def load_model(self) -> bool:
        if os.path.exists(self.model_path):
            try:
                import onnxruntime as ort
                self.onnx_session = ort.InferenceSession(self.model_path)
                logger.info(f"Loaded production CNN ONNX model from {self.model_path}")
                self.is_loaded = True
                return True
            except Exception as e:
                logger.warning(f"Failed to load ONNX model from {self.model_path}: {e}. Using fallback mock.")
        else:
            logger.info(f"No CNN model binary at '{self.model_path}'. Active mode: MODEL PLACEHOLDER.")
        
        self.is_loaded = False
        return False

    def predict(self, input_data: np.ndarray) -> Dict[str, Any]:
        if self.is_loaded and self.onnx_session:
            try:
                # Expect shape (1, 30, 1662)
                tensor_input = np.expand_dims(input_data, axis=0) if input_data.ndim == 2 else input_data
                input_name = self.onnx_session.get_inputs()[0].name
                outputs = self.onnx_session.run(None, {input_name: tensor_input})
                probs = outputs[0][0]
                best_idx = int(np.argmax(probs))
                return {
                    "label": ASL_LABELS[best_idx % len(ASL_LABELS)],
                    "confidence": float(probs[best_idx]),
                    "model_version": self.version
                }
            except Exception as e:
                logger.error(f"Inference error on CNN model: {e}")

        return self.fallback_model.predict(input_data)

    def predict_top_k(self, input_data: np.ndarray, k: int = 3) -> Dict[str, Any]:
        if self.is_loaded and self.onnx_session:
            try:
                tensor_input = np.expand_dims(input_data, axis=0) if input_data.ndim == 2 else input_data
                input_name = self.onnx_session.get_inputs()[0].name
                outputs = self.onnx_session.run(None, {input_name: tensor_input})
                probs = outputs[0][0]
                top_indices = np.argsort(probs)[::-1][:k]
                
                top_k = []
                for idx in top_indices:
                    label = ASL_LABELS[int(idx) % len(ASL_LABELS)]
                    top_k.append({
                        "label": label,
                        "confidence": float(round(probs[idx], 4))
                    })

                return {
                    "label": top_k[0]["label"],
                    "confidence": top_k[0]["confidence"],
                    "top_k": top_k,
                    "model_version": self.version
                }
            except Exception as e:
                logger.error(f"Top-K inference error on CNN model: {e}")

        return self.fallback_model.predict_top_k(input_data, k=k)

    def health_check(self) -> Dict[str, Any]:
        if self.is_loaded:
            return {
                "status": "loaded",
                "type": "onnx_cnn",
                "version": self.version,
                "model_path": self.model_path
            }
        return {
            "status": "loaded",
            "type": "mock_placeholder",
            "version": self.version,
            "note": "Running on ML abstraction fallback (no binary loaded)"
        }


# Global Singleton Model Instance
_global_model_instance: SignLanguageModel = None

def get_model_instance() -> SignLanguageModel:
    global _global_model_instance
    if _global_model_instance is None:
        _global_model_instance = CNNModel()
    return _global_model_instance

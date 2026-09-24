import time
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def get_auth_token():
    ts = int(time.time() * 1000)
    email = f"predict_{ts}@example.com"
    username = f"predict_{ts}"
    password = "Password123!"

    client.post("/api/auth/signup", json={
        "email": email,
        "username": username,
        "password": password
    })
    login_res = client.post("/api/auth/login", json={"email": email, "password": password})
    return login_res.json()["access_token"]

def test_predict_valid_shape():
    token = get_auth_token()
    headers = {"Authorization": f"Bearer {token}"}
    
    # 30 frames x 1662 keypoints
    valid_keypoints = [[0.1] * 1662 for _ in range(30)]
    
    response = client.post("/api/predict", json={"keypoints": valid_keypoints}, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert "label" in data
    assert "confidence" in data
    assert "top_k" in data
    assert len(data["top_k"]) > 0

def test_predict_invalid_shape_frames():
    token = get_auth_token()
    headers = {"Authorization": f"Bearer {token}"}
    
    # Invalid: 25 frames instead of 30
    invalid_keypoints = [[0.1] * 1662 for _ in range(25)]
    
    response = client.post("/api/predict", json={"keypoints": invalid_keypoints}, headers=headers)
    assert response.status_code == 400
    assert "Invalid temporal frames dimension" in response.text or "VALIDATION_ERROR" in response.text

def test_predict_invalid_shape_features():
    token = get_auth_token()
    headers = {"Authorization": f"Bearer {token}"}
    
    # Invalid: 100 features instead of 1662
    invalid_keypoints = [[0.1] * 100 for _ in range(30)]
    
    response = client.post("/api/predict", json={"keypoints": invalid_keypoints}, headers=headers)
    assert response.status_code == 400
    assert "Invalid feature dimension" in response.text or "VALIDATION_ERROR" in response.text

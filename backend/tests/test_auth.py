import time
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_signup_login_flow():
    ts = int(time.time())
    email = f"authtest_{ts}@example.com"
    username = f"authuser_{ts}"
    password = "SecurePassword123!"

    # Signup
    signup_res = client.post("/api/auth/signup", json={
        "email": email,
        "username": username,
        "password": password
    })
    assert signup_res.status_code == 201
    user_data = signup_res.json()
    assert user_data["email"] == email
    assert user_data["username"] == username

    # Login
    login_res = client.post("/api/auth/login", json={
        "email": email,
        "password": password
    })
    assert login_res.status_code == 200
    tokens = login_res.json()
    assert "access_token" in tokens
    assert "refresh_token" in tokens

    # Fetch Profile /me
    access_token = tokens["access_token"]
    me_res = client.get("/api/users/me", headers={"Authorization": f"Bearer {access_token}"})
    assert me_res.status_code == 200
    assert me_res.json()["username"] == username

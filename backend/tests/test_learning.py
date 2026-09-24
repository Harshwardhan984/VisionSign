import pytest
from fastapi.testclient import TestClient

def test_get_units(client: TestClient):
    response = client.get("/api/learning/units")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 1
    assert "title" in data[0]

def test_get_roadmap_guest(client: TestClient):
    response = client.get("/api/learning/roadmap")
    assert response.status_code == 200
    data = response.json()
    assert "units" in data
    assert len(data["units"]) >= 1

def test_get_lesson_detail(client: TestClient):
    response = client.get("/api/learning/lessons/1")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == 1
    assert "title" in data
    assert "signs" in data

def test_complete_lesson(client: TestClient):
    response = client.post("/api/learning/lessons/1/complete")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "xp_gained" in data

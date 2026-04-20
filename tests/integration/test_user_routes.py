from fastapi.testclient import TestClient
from app.main import app
import uuid

client = TestClient(app)


def test_register_user():
    unique = uuid.uuid4().hex[:8]
    user_data = {
        "username": f"testuser_{unique}",
        "email": f"testuser_{unique}@example.com",
        "password": "Password123"
    }

    response = client.post("/register", json=user_data)
    assert response.status_code == 201, response.json()

    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["username"] == user_data["username"]
    assert data["user"]["email"] == user_data["email"]


def test_login_user():
    unique = uuid.uuid4().hex[:8]
    user_data = {
        "username": f"loginuser_{unique}",
        "email": f"loginuser_{unique}@example.com",
        "password": "Password123"
    }

    register_response = client.post("/register", json=user_data)
    assert register_response.status_code == 201, register_response.json()

    login_data = {
        "email": user_data["email"],
        "password": user_data["password"]
    }

    response = client.post("/login", json=login_data)
    assert response.status_code == 200, response.json()

    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == user_data["email"]
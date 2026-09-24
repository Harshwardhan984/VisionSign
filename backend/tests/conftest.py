import sys
import os
import pytest
from fastapi.testclient import TestClient

user_site = r"C:\Users\harsh\AppData\Roaming\Python\Python313\site-packages"
if user_site not in sys.path and os.path.exists(user_site):
    sys.path.insert(0, user_site)

backend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.core.database import Base, engine
from app.db_seed import seed_database
from app.main import app

@pytest.fixture(scope="session", autouse=True)
def setup_test_database():
    Base.metadata.create_all(bind=engine)
    seed_database()
    yield

@pytest.fixture
def client():
    return TestClient(app)

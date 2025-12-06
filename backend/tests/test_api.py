from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app, get_db
from app.models import Base

# Setup InMemory DB for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create tables
Base.metadata.create_all(bind=engine)

# Dependency override
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Campaign Analytics API"}

def test_get_campaigns_empty():
    # Inicialmente vacía en la DB de test
    response = client.get("/campaigns/")
    assert response.status_code == 200
    data = response.json()
    assert data["data"] == []
    assert data["total"] == 0

# Nota: Para probar datos reales necesitaríamos crear fixtures, 
# pero esto demuestra que la estructura de tests funciona.

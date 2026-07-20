"""Backend API tests for Divyansh AI Labs - contact, newsletter, enquiry endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://labs-sap-training.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ------------------ Health ------------------
class TestHealth:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        assert "message" in r.json()


# ------------------ Contact ------------------
class TestContact:
    def test_create_contact_success(self, client):
        payload = {
            "name": "TEST_John Doe",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "+911234567890",
            "course": "SAP Training",
            "message": "I want to know more about the SAP course.",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == payload["email"]
        assert data["name"] == payload["name"]
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        # Persistence check
        list_r = client.get(f"{API}/contact")
        assert list_r.status_code == 200
        ids = [c["id"] for c in list_r.json()]
        assert data["id"] in ids

    def test_create_contact_invalid_email(self, client):
        payload = {"name": "TEST_X", "email": "not-an-email", "message": "Hello there"}
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_create_contact_missing_email(self, client):
        payload = {"name": "TEST_X", "message": "Hello there"}
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_list_contacts(self, client):
        r = client.get(f"{API}/contact")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# ------------------ Newsletter ------------------
class TestNewsletter:
    def test_subscribe_and_idempotent(self, client):
        email = f"test_nl_{uuid.uuid4().hex[:8]}@example.com"
        r1 = client.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 200, r1.text
        d1 = r1.json()
        assert d1["email"] == email
        assert "id" in d1

        # Second subscription with same email - should NOT error
        r2 = client.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 200, r2.text
        d2 = r2.json()
        assert d2["email"] == email
        # Idempotent: same id returned
        assert d1["id"] == d2["id"]

    def test_subscribe_invalid_email(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "invalid"})
        assert r.status_code == 422


# ------------------ Enquiry ------------------
class TestEnquiry:
    def test_create_enquiry(self, client):
        payload = {
            "name": "TEST_Enroll",
            "email": f"test_enq_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "9998887777",
            "course": "SAP Training",
        }
        r = client.post(f"{API}/enquiry", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["course"] == "SAP Training"
        assert data["email"] == payload["email"]
        assert "id" in data and len(data["id"]) > 0

        # Persist
        lst = client.get(f"{API}/enquiry")
        assert lst.status_code == 200
        assert data["id"] in [e["id"] for e in lst.json()]

    def test_create_enquiry_missing_course(self, client):
        payload = {"name": "TEST_Enroll", "email": "test@example.com"}
        r = client.post(f"{API}/enquiry", json=payload)
        assert r.status_code == 422

    def test_list_enquiries(self, client):
        r = client.get(f"{API}/enquiry")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

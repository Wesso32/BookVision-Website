"""Verify health, books, uploads, recognition, and history persistence."""

from fastapi.testclient import TestClient

from app.main import app

from sqlalchemy import select

from app.models import SearchHistory

client = TestClient(app)


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_get_books():
    response = client.get("/api/books")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_get_book_by_valid_id():
    response = client.get("/api/books/sample-001")

    assert response.status_code == 200
    assert response.json()["id"] == "sample-001"


def test_get_book_by_invalid_id():
    response = client.get("/api/books/not-real")

    assert response.status_code == 404


def test_search_books():
    response = client.get("/api/books/search?q=atomic")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_valid_upload():
    response = client.post(
        "/api/uploads/book-cover",
        files={"file": ("cover.png", b"fake image content", "image/png")},
    )

    assert response.status_code == 200
    assert response.json()["accepted"] is True


def test_unsupported_upload():
    response = client.post(
        "/api/uploads/book-cover",
        files={"file": ("notes.txt", b"not an image", "text/plain")},
    )

    assert response.status_code in [400, 415]


def test_recognition_response():
    response = client.post(
        "/api/recognition/book-cover",
        files={"file": ("cover.png", b"fake image content", "image/png")},
    )

    assert response.status_code == 200
    data = response.json()

    assert "bookId" in data
    assert "title" in data
    assert "confidence" in data
    assert "alternativeMatches" in data

def test_recognition_creates_search_history(test_db):
    response = client.post(
        "/api/recognition/book-cover",
        files={
            "file": (
                "cover.png",
                b"fake image content",
                "image/png",
            )
        },
    )

    assert response.status_code == 200

    history = test_db.scalar(
        select(SearchHistory).order_by(
            SearchHistory.id.desc()
        )
    )

    assert history is not None
    assert history.book_id == "sample-001"
    assert float(history.confidence) == 0.96

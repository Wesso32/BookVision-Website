"""Verify health, books, uploads, recognition, and history persistence."""

import pytest
from fastapi.testclient import TestClient

from app.main import app

from sqlalchemy import select

from app.models import Book, Category, SearchHistory
from app.api.routes import recognition as recognition_route
from app.services.recognition import (
    AlternativeRecognitionResult,
    InvalidImageError,
    NoMatchError,
    RecognitionResult,
)

client = TestClient(app)


@pytest.fixture
def mock_recognition(monkeypatch):
    async def fake_recognize_cover(content, *, local_books):
        return RecognitionResult(
            book_id="sample-001",
            title="Atomic Habits",
            author="James Clear",
            publisher="Avery",
            category="Self Development",
            score=0.96,
            extracted_text="Atomic Habits James Clear Avery",
            match_source="Mock OCR + local database",
            alternatives=[
                AlternativeRecognitionResult(
                    book_id="sample-005",
                    title="Deep Work",
                    author="Cal Newport",
                    score=0.89,
                    reason="Mock alternative",
                )
            ],
        )

    monkeypatch.setattr(
        recognition_route,
        "recognize_cover",
        fake_recognize_cover,
    )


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


def test_recognition_response(mock_recognition):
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


def test_recognition_creates_search_history(test_db, mock_recognition):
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


def test_recognition_rejects_oversized_file():
    response = client.post(
        "/api/recognition/book-cover",
        files={
            "file": (
                "large.png",
                b"x" * ((5 * 1024 * 1024) + 1),
                "image/png",
            )
        },
    )

    assert response.status_code == 413


def test_recognition_handles_invalid_image(monkeypatch):
    async def invalid_image(content, *, local_books):
        raise InvalidImageError("Uploaded file is not a valid image")

    monkeypatch.setattr(
        recognition_route,
        "recognize_cover",
        invalid_image,
    )

    response = client.post(
        "/api/recognition/book-cover",
        files={"file": ("bad.png", b"not an image", "image/png")},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Uploaded file is not a valid image"


def test_recognition_handles_no_match(monkeypatch):
    async def no_match(content, *, local_books):
        raise NoMatchError("No confident book match was found")

    monkeypatch.setattr(
        recognition_route,
        "recognize_cover",
        no_match,
    )

    response = client.post(
        "/api/recognition/book-cover",
        files={"file": ("unknown.png", b"image bytes", "image/png")},
    )

    assert response.status_code == 404
    assert response.json()["detail"] == "No confident book match was found"

def test_create_category():
    response = client.post(
        "/api/categories/",
        json={"name": "Science"},
    )

    assert response.status_code == 201
    assert response.json()["name"] == "Science"
    assert isinstance(response.json()["id"], int)


def test_list_categories():
    client.post(
        "/api/categories/",
        json={"name": "Science"},
    )

    response = client.get("/api/categories/")

    assert response.status_code == 200
    assert any(
        category["name"] == "Science"
        for category in response.json()
    )


def test_reject_duplicate_category():
    client.post(
        "/api/categories/",
        json={"name": "Science"},
    )

    response = client.post(
        "/api/categories/",
        json={"name": "science"},
    )

    assert response.status_code == 409
    assert response.json()["detail"] == "Category already exists"


def test_delete_category_clears_book(test_db):
    create_response = client.post(
        "/api/categories/",
        json={"name": "Science"},
    )
    category_id = create_response.json()["id"]

    book = test_db.get(Book, "sample-001")
    book.category_id = category_id
    book.category = "Science"
    test_db.commit()

    response = client.delete(
        f"/api/categories/{category_id}"
    )

    assert response.status_code == 204

    test_db.expire_all()

    updated_book = test_db.get(Book, "sample-001")

    assert updated_book.category_id is None
    assert updated_book.category is None
    assert test_db.get(Category, category_id) is None


def test_delete_unknown_category():
    response = client.delete("/api/categories/999999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Category not found"
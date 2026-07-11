"""Return the simulated recognition match and save its search history."""

from decimal import Decimal

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import Book
from app.services import create_search_history


router = APIRouter()

ALLOWED_TYPES = {
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
}


@router.post("/book-cover")
async def recognize_book_cover(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=415,
            detail="Unsupported file type",
        )

    matched_book = db.get(Book, "sample-001")

    if matched_book is None:
        raise HTTPException(
            status_code=404,
            detail="Simulated matched book was not found",
        )

    extracted_text = "Atomic Habits James Clear Avery"

    try:
        create_search_history(
            db,
            book_id=matched_book.id,
            query=None,
            extracted_text=extracted_text,
            confidence=Decimal("0.96"),
        )
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Recognition succeeded but history could not be saved",
        )

    return {
        "bookId": matched_book.id,
        "title": matched_book.title,
        "author": matched_book.author,
        "publisher": matched_book.publisher,
        "category": matched_book.category,
        "confidence": "96%",
        "extractedText": extracted_text,
        "matchSource": "Simulated Week 4 database result",
        "fileName": file.filename,
        "alternativeMatches": [
            {
                "bookId": "sample-005",
                "title": "Deep Work",
                "author": "Cal Newport",
                "confidence": "89%",
                "reason": "Similar self-development category",
            }
        ],
    }

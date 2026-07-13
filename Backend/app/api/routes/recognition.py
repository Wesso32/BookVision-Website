"""Recognize an uploaded book cover and save its search history."""

from decimal import Decimal

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.routes.uploads import MAX_FILE_SIZE
from app.db.session import get_db
from app.models import Book
from app.schemas.recognition import RecognitionResponse
from app.services import create_search_history
from app.services.recognition import (
    InvalidImageError,
    NoMatchError,
    RecognitionUnavailableError,
    recognize_cover,
)


router = APIRouter()

ALLOWED_TYPES = {
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
}


@router.post(
    "/book-cover",
    response_model=RecognitionResponse,
)
async def recognize_book_cover(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=415,
            detail="Unsupported file type",
        )

    content = await file.read()

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File is too large",
        )

    local_books = list(db.scalars(select(Book)).all())

    try:
        result = await recognize_cover(
            content,
            local_books=local_books,
        )
    except InvalidImageError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except NoMatchError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except RecognitionUnavailableError as exc:
        raise HTTPException(
            status_code=503,
            detail="Recognition service is temporarily unavailable",
        ) from exc

    try:
        create_search_history(
            db,
            book_id=result.book_id,
            query=None,
            extracted_text=result.extracted_text,
            confidence=Decimal(str(result.score)),
        )
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Recognition succeeded but history could not be saved",
        ) from exc

    return {
        "bookId": result.book_id,
        "title": result.title,
        "author": result.author,
        "publisher": result.publisher,
        "category": result.category,
        "confidence": f"{round(result.score * 100)}%",
        "extractedText": result.extracted_text,
        "matchSource": result.match_source,
        "fileName": file.filename,
        "alternativeMatches": [
            {
                "bookId": alternative.book_id,
                "title": alternative.title,
                "author": alternative.author,
                "confidence": f"{round(alternative.score * 100)}%",
                "reason": alternative.reason,
            }
            for alternative in result.alternatives
        ],
    }

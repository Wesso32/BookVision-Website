"""Persist recognition history and roll back safely when a write fails."""

from decimal import Decimal

from sqlalchemy.orm import Session

from app.models import SearchHistory


def create_search_history(
    db: Session,
    *,
    book_id: str | None,
    query: str | None,
    extracted_text: str | None,
    confidence: Decimal | None,
) -> SearchHistory:
    history = SearchHistory(
        book_id=book_id,
        query=query,
        extracted_text=extracted_text,
        confidence=confidence,
    )

    db.add(history)

    try:
        db.commit()
        db.refresh(history)
    except Exception:
        db.rollback()
        raise

    return history

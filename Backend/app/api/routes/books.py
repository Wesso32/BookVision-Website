"""Serve database-backed book list, search, and detail endpoints."""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import Book
from app.schemas import BookResponse


router = APIRouter()


@router.get("/", response_model=list[BookResponse])
def get_books(db: Session = Depends(get_db)):
    statement = select(Book).order_by(Book.title)

    return db.scalars(statement).all()


@router.get("/search", response_model=list[BookResponse])
def search_books(
    q: str = Query(min_length=1, max_length=200),
    db: Session = Depends(get_db),
):
    query = q.strip()

    if not query:
        raise HTTPException(
            status_code=422,
            detail="Search query cannot be empty",
        )

    search_pattern = f"%{query}%"

    statement = (
        select(Book)
        .where(
            or_(
                Book.title.ilike(search_pattern),
                Book.author.ilike(search_pattern),
                Book.category.ilike(search_pattern),
            )
        )
        .order_by(Book.title)
    )

    return db.scalars(statement).all()


@router.get("/{book_id}", response_model=BookResponse)
def get_book(
    book_id: str,
    db: Session = Depends(get_db),
):
    book = db.get(Book, book_id)

    if book is None:
        raise HTTPException(
            status_code=404,
            detail="Book not found",
        )

    return book

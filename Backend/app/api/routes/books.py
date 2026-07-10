import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter()

DATA_FILE = Path(__file__).resolve().parents[2] / "data" / "sample-books.json"


def load_books():
    with DATA_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)


@router.get("/")
def get_books():
    return load_books()


@router.get("/search")
def search_books(q: str):
    query = q.lower()
    books = load_books()

    return [
        book
        for book in books
        if query in book["title"].lower()
        or query in book["author"].lower()
        or query in book["category"].lower()
    ]


@router.get("/{book_id}")
def get_book(book_id: str):
    books = load_books()

    for book in books:
        if book["id"] == book_id:
            return book

    raise HTTPException(status_code=404, detail="Book not found")
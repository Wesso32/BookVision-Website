"""Seed PostgreSQL with the sample books without creating duplicates."""

import json
from pathlib import Path

from sqlalchemy import select

from app.db.session import SessionLocal
from app.models import Book


DATA_FILE = (
    Path(__file__).resolve().parents[1]
    / "data"
    / "sample-books.json"
)

REQUIRED_FIELDS = {"id", "title", "author"}


def seed_books():
    db = SessionLocal()

    inserted = 0
    skipped = 0
    rejected = 0

    try:
        with DATA_FILE.open("r", encoding="utf-8") as file:
            books_data = json.load(file)

        for book_data in books_data:
            missing_fields = REQUIRED_FIELDS - book_data.keys()

            if missing_fields:
                print(
                    f"Rejected record: missing {sorted(missing_fields)}"
                )
                rejected += 1
                continue

            existing_id = db.scalar(
                select(Book.id).where(Book.id == book_data["id"])
            )

            if existing_id is not None:
                skipped += 1
                continue

            db.add(Book(**book_data))
            inserted += 1

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()

    print(f"Inserted: {inserted}")
    print(f"Skipped: {skipped}")
    print(f"Rejected: {rejected}")


if __name__ == "__main__":
    seed_books()

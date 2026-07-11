"""Export all ORM models so SQLAlchemy and Alembic can discover them."""

from app.models.book import Book
from app.models.search_history import SearchHistory

__all__ = ["Book", "SearchHistory"]

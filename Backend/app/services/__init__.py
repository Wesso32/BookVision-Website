"""Export reusable business operations used by API routes."""

from app.services.search_history import create_search_history

__all__ = ["create_search_history"]

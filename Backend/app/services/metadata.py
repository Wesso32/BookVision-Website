"""Search Open Library and map provider records into book candidates."""

import httpx

from app.services.ranking import BookCandidate


SEARCH_URL = "https://openlibrary.org/search.json"


class MetadataServiceError(RuntimeError):
    """Raised when the metadata provider cannot complete a search."""


def _first_text(value) -> str | None:
    if isinstance(value, list):
        return str(value[0]).strip() if value else None
    if isinstance(value, str):
        return value.strip() or None
    return None


def _isbn_by_length(values, length: int) -> str | None:
    if not isinstance(values, list):
        return None

    for value in values:
        normalized = "".join(
            character for character in str(value) if character.isdigit()
        )
        if len(normalized) == length:
            return normalized

    return None


def _map_document(document: dict) -> BookCandidate | None:
    title = str(document.get("title") or "").strip()
    if not title:
        return None

    cover_id = document.get("cover_i")
    cover_url = (
        f"https://covers.openlibrary.org/b/id/{cover_id}-L.jpg?default=false"
        if cover_id
        else None
    )

    return BookCandidate(
        source_id=str(document.get("key") or title),
        title=title,
        author=_first_text(document.get("author_name")),
        publisher=_first_text(document.get("publisher")),
        category=_first_text(document.get("subject")),
        publication_year=document.get("first_publish_year"),
        isbn_10=_isbn_by_length(document.get("isbn"), 10),
        isbn_13=_isbn_by_length(document.get("isbn"), 13),
        cover_url=cover_url,
        source="Open Library",
    )


def _documents_from_response(response: httpx.Response) -> list[dict]:
    try:
        payload = response.json()
    except (TypeError, ValueError) as exc:
        raise MetadataServiceError(
            "Book metadata search returned an invalid response"
        ) from exc

    if not isinstance(payload, dict):
        raise MetadataServiceError(
            "Book metadata search returned an invalid response"
        )

    documents = payload.get("docs", [])
    if not isinstance(documents, list):
        raise MetadataServiceError(
            "Book metadata search returned an invalid response"
        )

    return [
        document
        for document in documents
        if isinstance(document, dict)
    ]


async def search_books(query: str, limit: int = 5) -> list[BookCandidate]:
    if not query.strip():
        return []

    params = {
        "q": query,
        "limit": limit,
        "fields": (
            "key,title,author_name,first_publish_year,"
            "publisher,isbn,subject,cover_i"
        ),
    }
    headers = {"User-Agent": "BookVision practice project"}

    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(8.0),
            headers=headers,
        ) as client:
            response = await client.get(SEARCH_URL, params=params)
            response.raise_for_status()
    except httpx.HTTPError as exc:
        raise MetadataServiceError("Book metadata search is unavailable") from exc

    documents = _documents_from_response(response)
    candidates = [
        candidate
        for document in documents
        if (candidate := _map_document(document)) is not None
    ]
    return candidates[:limit]

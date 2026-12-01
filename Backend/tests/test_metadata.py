"""Verify defensive parsing of Open Library metadata responses."""

import pytest

from app.services.metadata import (
    MetadataServiceError,
    _documents_from_response,
)


class FakeResponse:
    def __init__(self, payload=None, error: Exception | None = None):
        self.payload = payload
        self.error = error

    def json(self):
        if self.error is not None:
            raise self.error
        return self.payload


def test_documents_from_response_accepts_document_dictionaries():
    response = FakeResponse(
        {
            "docs": [
                {"key": "/works/OL1W", "title": "Valid"},
                "invalid item",
            ]
        }
    )

    assert _documents_from_response(response) == [
        {"key": "/works/OL1W", "title": "Valid"}
    ]


@pytest.mark.parametrize(
    "response",
    [
        FakeResponse(error=ValueError("invalid JSON")),
        FakeResponse([]),
        FakeResponse({"docs": "not a list"}),
    ],
)
def test_documents_from_response_rejects_malformed_payloads(response):
    with pytest.raises(MetadataServiceError):
        _documents_from_response(response)

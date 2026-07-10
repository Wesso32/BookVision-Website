# Metadata API Integration Plan

Week 3 decision: use Open Library as the first metadata provider.

## Provider Choice

BookVision should start with Open Library because it provides public book search, work, edition, ISBN, and cover endpoints without requiring a secret API key. That keeps the first backend integration simple and safe for a practice project.

Google Books can still be added later if BookVision needs stronger commercial metadata coverage or richer descriptions.

## Source Docs

- Open Library API overview: https://openlibrary.org/developers/api
- Open Library Search API: https://openlibrary.org/dev/docs/api/search
- Open Library Books API: https://openlibrary.org/dev/docs/api/books
- Open Library Covers API: https://openlibrary.org/dev/docs/api/covers

## First Endpoint To Use

Search endpoint:

```text
GET https://openlibrary.org/search.json
```

Example:

```text
https://openlibrary.org/search.json?q=atomic%20habits&limit=5
```

Recommended query parameters:

- `q`: user search text, such as title, author, or ISBN.
- `limit`: maximum number of results to return.
- `fields`: optional field list to reduce response size.

Suggested fields:

```text
key,title,author_name,first_publish_year,publisher,isbn,subject,cover_i,language
```

## Follow-Up Endpoints

ISBN lookup:

```text
GET https://openlibrary.org/isbn/{isbn}.json
```

Work lookup:

```text
GET https://openlibrary.org/works/{work_id}.json
```

Edition lookup:

```text
GET https://openlibrary.org/books/{edition_id}.json
```

Cover image URL:

```text
https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false
```

Alternative cover URL using Open Library cover ID:

```text
https://covers.openlibrary.org/b/id/{cover_id}-L.jpg?default=false
```

## Expected Response Fields

From the Search API response:

- `docs`: list of book results.
- `numFound`: number of matching records.
- `title`: book title.
- `author_name`: list of authors.
- `first_publish_year`: first known publication year.
- `publisher`: list of publishers.
- `isbn`: list of ISBN values.
- `subject`: list of subjects/categories.
- `cover_i`: Open Library cover ID.
- `key`: work key, such as `/works/OL123W`.

## Field Mapping

| BookVision field | Open Library source |
| --- | --- |
| `title` | `docs[].title` |
| `author` | first value from `docs[].author_name` |
| `description` | work detail `description`, if fetched later |
| `category` | first useful value from `docs[].subject` |
| `publisher` | first value from `docs[].publisher` |
| `publication_year` | `docs[].first_publish_year` |
| `isbn_10` | ISBN value with 10 digits when available |
| `isbn_13` | ISBN value with 13 digits when available |
| `cover_url` | Covers API URL using ISBN or `cover_i` |
| `source` | `open-library` |

## Limitations

- Open Library metadata can be incomplete or inconsistent.
- Some books may not have cover images.
- Subjects can be broad and may need cleanup before becoming BookVision categories.
- Search results can include multiple editions of the same work.
- The public API should not be used as a high-traffic or bulk backend.
- Requests should identify the app with a `User-Agent` when integration is added.
- Responses should be cached where practical.

## Fallback Behavior

If no metadata is found:

- Return an empty result list for search.
- Keep any locally known title, author, or OCR text.
- Show `Unknown` for missing optional fields.
- Use an empty `cover_url` if no cover exists.
- Do not fail the upload or recognition flow only because external metadata is missing.

## Secret Handling

Open Library does not require an API key for this first plan. Do not add secret API keys, tokens, or personal contact details to the repo.

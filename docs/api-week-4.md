# Week 4 Database and API Guide

Week 4 moves book reads from a local JSON file to PostgreSQL and stores a history row after each successful simulated recognition. Real OCR/AI matching and authentication remain deferred.

## Prerequisites

- Python 3.10+
- PostgreSQL running locally on port `5432`
- A database named `bookvision`
- A login role named `bookvision_user` that owns the database

## Environment Setup

In pgAdmin, create a login role named `bookvision_user`, enable login, and assign a local password. Then create a database named `bookvision` with `bookvision_user` as its owner. The application connection should use host `localhost` and the default PostgreSQL port `5432`.

You can verify the connection in pgAdmin's Query Tool:

```sql
SELECT current_database(), current_user;
```

The expected values are `bookvision` and `bookvision_user`.

From `Backend`, copy `.env.example` to `.env` and replace the placeholder password with the local `bookvision_user` password:

```env
DATABASE_URL=postgresql+psycopg://bookvision_user:your_local_password@localhost:5432/bookvision
```

`Backend/.env` is ignored by Git. Do not add real credentials to documentation, source files, `alembic.ini`, or commits.

Install dependencies from the backend virtual environment:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

## Migration Commands

Run all commands from `Backend`:

```powershell
py -m alembic upgrade head
py -m alembic current
py -m alembic history
```

Create a migration after changing an ORM model:

```powershell
py -m alembic revision --autogenerate -m "describe schema change"
```

Review every generated migration before applying it. To test one rollback on a disposable database:

```powershell
py -m alembic downgrade -1
py -m alembic upgrade head
```

Do not downgrade a database containing important data without reviewing the migration's `downgrade()` operations.

## Seed Data

The JSON file at `app/data/sample-books.json` remains the repeatable seed source; application routes no longer read it directly.

```powershell
py -m app.scripts.seed_books
```

The first run inserts the ten sample books. Later runs skip existing IDs and report inserted, skipped, and rejected totals.

## Run and Verify

```powershell
py -m uvicorn app.main:app --reload
```

Local URLs:

```text
http://127.0.0.1:8000/health
http://127.0.0.1:8000/docs
http://127.0.0.1:8000/redoc
```

Database-backed endpoints:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/books/` | Return books from PostgreSQL ordered by title. |
| `GET` | `/api/books/search?q=atomic` | Case-insensitive title, author, or category search. |
| `GET` | `/api/books/{book_id}` | Return one PostgreSQL book or `404`. |
| `POST` | `/api/recognition/book-cover` | Return the simulated match and save anonymous history. |

The recognition upload uses `multipart/form-data` with a file field named `file`. Supported types are PNG, JPEG/JPG, and WebP.

Example successful recognition behavior:

1. Validate the uploaded content type.
2. Read `sample-001` from PostgreSQL as the simulated match.
3. Save its extracted text, numeric confidence `0.9600`, and timestamp in `search_history`.
4. Return the existing frontend-compatible recognition response.

If the simulated book is missing, the endpoint returns `404`. If the history write fails, the transaction rolls back and the endpoint returns a safe `500` response.

## Database Checks

Use pgAdmin or `psql`:

```sql
SELECT id, title, author
FROM books
ORDER BY id;

SELECT id, book_id, extracted_text, confidence, created_at
FROM search_history
ORDER BY id DESC;
```

## Tests

Backend tests override the production database dependency with an isolated in-memory SQLite database:

```powershell
py -m pytest
```

Verified Week 4 result: 9 backend tests pass. A Starlette test-client deprecation warning remains non-blocking dependency maintenance work.

Frontend verification from `Frontend`:

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

Verified result: 7 frontend tests pass, lint passes, and the production build succeeds.

## Current Limitations

- Recognition matching remains simulated.
- History is anonymous because authentication is not implemented.
- There is no public history-reading endpoint yet.
- Trending and profile pages still use frontend sample data.
- Users, preferences, stores, images, and detailed recognition-request tables are deferred.

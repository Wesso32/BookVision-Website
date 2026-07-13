# BookVision Project Board

This local project board tracks the Week 1 setup work and the next frontend/backend milestones. A GitHub repository already exists for the project; this file keeps the planning status visible inside the repo.

## Done

- Define the MVP scope in the README.
- Choose the initial stack: React, Vite, React Router, and CSS for the frontend.
- Create the React frontend project in `Frontend`.
- Add main application routes.
- Create homepage, upload, book details, trending, login, signup, profile, admin, about, and contact pages.
- Add light, dark, and system theme support.
- Prepare starter sample book data in `Frontend/src/data/sample-books.json`.
- Add a frontend data wrapper in `Frontend/src/data/books.js`.
- Add simulated recognition result data in `Frontend/src/data/recognition-results.js`.
- Improve the upload result panel with best match, OCR text, alternatives, and reset action.
- Add upload validation for PNG, JPG, JPEG, WebP, and a 5 MB size limit.
- Add frontend component tests for upload, dashboard filtering, and theme switching.
- Add Week 2 responsive check notes in `docs/week-2-responsive-check.md`.
- Complete manual responsive checks for desktop, laptop, tablet, and mobile.
- Complete the Week 2 frontend MVP checklist in `docs/week-2-checklist.md`.
- Add hidden-by-default checklist style notes in `docs/checklist-style.md`.
- Add Week 3 backend/API checklist in `docs/week-3-checklist.md`.
- Add Week 4 database/persistence checklist in `docs/week-4-checklist.md`.
- Add Week 4 database design in `docs/database-design.md`.
- Add Week 4 database/API setup and verification guide in `docs/api-week-4.md`.
- Add the Week 5 AI recognition checklist in `docs/week-5-checklist.md`.
- Add the manual Week 5 implementation walkthrough in `docs/week-5-manual-guide.md`.
- Create the FastAPI backend skeleton in `Backend`.
- Add Week 3 backend routes for health, books, uploads, and simulated recognition.
- Add backend sample book data in `Backend/app/data/sample-books.json`.
- Add backend API tests in `Backend/tests/test_api.py`.
- Pass the Week 4 backend API and persistence suite with 9 tests using `py -m pytest`.
- Confirm manual API testing passes through FastAPI docs.
- Connect the upload page to the backend recognition API for local testing.
- Confirm the frontend upload-to-recognition API smoke test passes.
- Pass the frontend test suite after wiring the upload page to the API.
- Add Week 3 API documentation in `docs/api-week-3.md`.
- Add Open Library metadata integration planning in `docs/metadata-api-plan.md`.
- Add Week 1 wireframes in `docs/wireframes.md`.
- Add Week 1 route verification notes in `docs/week-1-route-check.md`.
- Configure PostgreSQL through an environment-based database URL.
- Add SQLAlchemy models for books and anonymous search history.
- Add and verify the initial Alembic migration for `books` and `search_history`.
- Seed 10 sample books idempotently from the existing JSON seed source.
- Replace books route JSON reads with PostgreSQL queries and Pydantic responses.
- Persist simulated recognition history with rollback on failed writes.
- Isolate backend tests with an in-memory SQLite dependency override.
- Pass 7 frontend tests, ESLint, and the Vite production build after Week 4 changes.
- Confirm `Backend/.env` is ignored by Git.
- Add Pillow image decoding, EXIF orientation, RGB conversion, and bounded resizing.
- Add cached EasyOCR recognition for Arabic and English cover text.
- Add Open Library metadata lookup with timeouts and a local-book fallback.
- Add deterministic candidate ranking, alternatives, and a controlled no-match threshold.
- Replace the simulated recognition route with the real Week 5 pipeline.
- Persist real OCR text and numeric ranking confidence after successful recognition.
- Seed and verify 14 books, including four Arabic acceptance covers.
- Run and document the CLIP CPU experiment; all four identical known covers rank first.
- Record manual CPU recognition timing: 9.90-13.54 seconds cold and 6.13-6.78 seconds warm.
- Pass 13 backend tests after the Week 5 changes.
- Pass 7 frontend tests, ESLint, and the Vite production build during final Week 5 verification.
- Document Week 5 CLIP results in `docs/week-5-clip-results.md`.

## In Progress

- Improve preprocessing or add an OCR fallback for difficult stylized covers.
- Expand isolated tests for preprocessing, OCR, metadata failures, and ranking edge cases.
- Plan authenticated ownership before exposing search-history reads.

## Todo

- Add author/category search, uniqueness-conflict, and rollback-specific database tests.
- Add transformed or second-photo covers to evaluate CLIP beyond identical-image comparisons.
- Decide whether stored cover embeddings justify integrating CLIP into the request path.
- Design deferred users, preferences, images, stores, and book-store entities before migrating them.
- Connect trending and profile pages to persisted data after authorization rules exist.

## Blocked / Later

- Real authentication waits for auth backend implementation.
- Public search-history reads wait for authentication and ownership rules.
- Real trending counts wait for search history data.
- Deployment waits until the MVP flow is stable.

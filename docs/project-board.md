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
- Create the FastAPI backend skeleton in `Backend`.
- Add Week 3 backend routes for health, books, uploads, and simulated recognition.
- Add backend sample book data in `Backend/app/data/sample-books.json`.
- Add backend API tests in `Backend/tests/test_api.py`.
- Pass backend API tests with `python -m pytest`.
- Confirm manual API testing passes through FastAPI docs.
- Connect the upload page to the backend recognition API for local testing.
- Confirm the frontend upload-to-recognition API smoke test passes.
- Pass the frontend test suite after wiring the upload page to the API.
- Add Week 3 API documentation in `docs/api-week-3.md`.
- Add Open Library metadata integration planning in `docs/metadata-api-plan.md`.
- Add Week 1 wireframes in `docs/wireframes.md`.
- Add Week 1 route verification notes in `docs/week-1-route-check.md`.

## In Progress

- Keep README progress and limitations aligned with the real project state.
- Polish frontend pages before moving into backend/API work.
- Prepare for database, metadata API, and real OCR/AI work in later phases.

## Todo

- Add Pydantic response models for backend API responses.
- Add an oversized upload test for the backend.
- Continue with the next backend/database milestone.

## Blocked / Later

- Real authentication waits for auth backend implementation.
- Search history persistence waits for database setup.
- Real trending counts wait for search history data.
- Real AI/OCR recognition waits for the AI pipeline.
- Deployment waits until the MVP flow is stable.

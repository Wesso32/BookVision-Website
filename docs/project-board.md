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
- Add Week 1 wireframes in `docs/wireframes.md`.
- Add Week 1 route verification notes in `docs/week-1-route-check.md`.

## In Progress

- Keep README progress and limitations aligned with the real project state.
- Polish frontend pages before moving into backend/API work.
- Replace simulated recognition with real backend behavior in a later phase.

## Todo

- Start backend setup in Week 3.
- Create upload and book search API skeletons.
- Prepare Google Books or Open Library API integration.

## Blocked / Later

- Real authentication waits for backend implementation.
- Search history persistence waits for database setup.
- Real trending counts wait for search history data.
- AI/OCR recognition waits for the backend and AI pipeline.
- Deployment waits until the MVP flow is stable.

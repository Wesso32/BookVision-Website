# Book Recognizer System

Book Recognizer System, also named BookVision in the frontend, is a personal practice and portfolio project for building an AI-powered full-stack web application. The main idea is simple: a user uploads a book cover image, the system recognizes the possible book, shows useful metadata, saves the search, and uses search activity to build a trending dashboard.

The project follows the revised two-month plan from `Book_Recognizer_System_Practice_Project_Plan_Revised.pdf`. Week 1 setup, Week 2 frontend work, the Week 3 backend/API skeleton, the Week 4 database milestone, and the Week 5 AI/OCR recognition prototype are implemented and documented.

## Project Goals

- Practice frontend development with React and responsive UI.
- Build a backend API for uploads, books, users, search history, and recognition requests.
- Design a database for users, books, images, search history, stores, and preferences.
- Create an AI/OCR recognition pipeline using pretrained tools instead of training a large model from scratch.
- Connect book metadata APIs such as Google Books or Open Library.
- Add basic security, testing, and portfolio documentation.

## MVP Scope

The first version should focus on the core user flow:

1. User opens the website.
2. User uploads a book cover image.
3. The system validates the image.
4. The backend sends the image to an OCR/AI recognition pipeline.
5. The system returns the most likely book match and useful metadata.
6. User views book details and store/source links.
7. Search history updates the trending dashboard.

## Planned MVP Features

- Homepage with clear entry point to upload.
- Upload page with image preview and validation messages.
- Recognition result layout with confidence score and extracted details.
- Book details page with title, author, description, category, year, ISBN, cover, and source links.
- Trending dashboard based on search count.
- User profile for name, language, theme, and search history.
- Dark/light theme support.
- Basic login/register if time allows after the main recognition flow works.

## Current Progress

Completed or started:

- GitHub repository exists for the project.
- React frontend project exists in `Frontend`.
- Website name and logo assets are present.
- Homepage route is implemented.
- Upload page UI is implemented with drag/drop, preview, delete, and simulated analysis.
- Book details page exists with sample book data and store links.
- Trending dashboard exists with sample book data and filters.
- Login, signup, user profile, admin, about, and contact pages exist.
- Light/dark/system theme support exists in the frontend.
- Starter sample books dataset exists in `Frontend/src/data/sample-books.json`.
- Sample book data is connected through `Frontend/src/data/books.js`.
- FastAPI backend skeleton exists in `Backend`.
- Backend routes exist for health, books, uploads, and real image-based recognition.
- PostgreSQL stores seeded book metadata and anonymous recognition history.
- SQLAlchemy models exist for `books` and `search_history`.
- Alembic manages the initial database schema migration.
- Book list, search, and detail endpoints now query PostgreSQL.
- Successful recognition writes real extracted text and numeric ranking confidence to search history.
- The seed command imports 14 sample books and safely skips duplicate IDs.
- Upload page can call the backend recognition API during local testing.
- Thirteen backend tests pass with an isolated in-memory SQLite database.
- Seven frontend tests pass; ESLint and the Vite production build also pass.
- Week 3 API documentation is stored in `docs/api-week-3.md`.
- Metadata API planning is stored in `docs/metadata-api-plan.md`.
- Week 1 wireframes are stored in `docs/wireframes.md`.
- Local project board is stored in `docs/project-board.md`.
- Route verification notes are stored in `docs/week-1-route-check.md`.
- Week 4 database design is stored in `docs/database-design.md`.
- Week 4 setup, migration, seed, API, and test commands are stored in `docs/api-week-4.md`.
- Week 5 AI recognition tasks are stored in `docs/week-5-checklist.md`.
- The step-by-step Week 5 implementation walkthrough is stored in `docs/week-5-manual-guide.md`.
- Pillow normalizes uploaded images before EasyOCR extracts Arabic and English text.
- Open Library supplies external metadata candidates with a local seeded-book fallback.
- Deterministic ranking returns a best match, alternatives, and a controlled no-match response.
- The CLIP CPU experiment ranked all four identical known covers first; detailed results are stored in `docs/week-5-clip-results.md`.
- Manual CPU recognition measured 9.90-13.54 seconds cold and 6.13-6.78 seconds warm.
- Final Week 5 verification passed 13 backend tests, 7 frontend tests, ESLint, and the Vite production build.

Not completed yet:

- Book details, trending, admin, and profile pages still use static frontend sample data.
- Authentication and user ownership are not implemented, so history remains anonymous and has no public read endpoint.
- Users, preferences, images, stores, and book-store database entities are deferred.
- CLIP is an evaluated experiment and is not integrated into the live recognition request path.
- The difficult stylized Arabic cover produced a controlled no-match because OCR found no readable text.
- Fine-grained mocked tests for every OCR, metadata, preprocessing, and ranking branch remain to be added.
- The README and planning docs should continue to be updated as each phase is completed.

## Tech Stack

Current frontend:

- React
- Vite
- React Router
- CSS

Current backend:

- FastAPI
- Pytest
- Uvicorn
- PostgreSQL
- SQLAlchemy 2.x
- Alembic
- Psycopg
- Pydantic settings
- JSON used only as repeatable seed input

Current AI stack and later integrations:

- EasyOCR for Arabic and English OCR
- Pillow for image validation and normalization
- Open Library Search API for metadata candidates
- CLIP embeddings as an offline cover-similarity experiment
- PyTorch and Transformers in CPU mode, with automatic CUDA selection when available
- Postman or FastAPI Swagger UI for backend/API testing
- Playwright or browser dev tools for end-to-end and responsive checks

## Project Structure

```text
Book Recognizer system/
  Backend/
    app/
      main.py
      core/
        config.py
      db/
        base.py
        session.py
      models/
        book.py
        search_history.py
      schemas/
        book.py
        recognition.py
      services/
        image_processing.py
        ocr.py
        metadata.py
        ranking.py
        recognition.py
        clip_similarity.py
        search_history.py
      scripts/
        seed_books.py
        run_clip_experiment.py
      api/
        routes/
          books.py
          uploads.py
          recognition.py
      data/
        sample-books.json
    tests/
      conftest.py
      test_api.py
    alembic/
      versions/
    alembic.ini
    .env.example
    requirements.txt
  Frontend/
    src/
      App.jsx
      App.css
      index.css
      pages/
        UploadPage.jsx
        BookDetailsPage.jsx
        TrendingDashboardPage.jsx
        UserProfile.jsx
        LoginPage.jsx
        SignupPage.jsx
        AdminPage.jsx
        about.jsx
      data/
        books.js
        sample-books.json
      assets/
  docs/
    wireframes.md
    project-board.md
    week-1-route-check.md
    week-3-checklist.md
    week-4-checklist.md
    week-5-checklist.md
    week-5-manual-guide.md
    api-week-3.md
    api-week-4.md
    database-design.md
    metadata-api-plan.md
  Frontend_implemntation.txt
  Book recognizer system (Website nam.txt
  Book_Recognizer_System_Practice_Project_Plan_Revised.pdf
  README.md
```

## Run the Frontend

From the `Frontend` folder:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Run the Backend

From the `Backend` folder:

```bash
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

Copy `.env.example` to `.env`, enter the local PostgreSQL credentials, then prepare and run the backend:

```bash
py -m alembic upgrade head
py -m app.scripts.seed_books
py -m uvicorn app.main:app --reload
```

Detailed PostgreSQL and migration instructions are in `docs/api-week-4.md`.

Backend local URLs:

```text
http://127.0.0.1:8000/health
http://127.0.0.1:8000/docs
http://127.0.0.1:8000/redoc
```

Run backend tests:

```bash
py -m pytest
```

## Known Limitations

- The frontend currently uses static sample data.
- Recognition depends on the uploaded image, but difficult or stylized covers can still produce no match.
- Login and signup are UI-only and do not authenticate users.
- Recognition history is persisted anonymously, but the profile history UI is not connected to it.
- Trending data is sample-based, not calculated from real searches.
- Store links are sample external links, not real inventory integration.
- The database currently contains only books and search history; other planned entities are deferred.
- CLIP currently compares fixture images offline and does not contribute to live endpoint ranking.
- Recognition confidence is a prototype ranking score, not a calibrated probability.
- CPU inference is suitable for the prototype but remains slow compared with GPU inference.
- There is no deployment setup yet.
- Project documentation should be updated continuously as each week is completed.



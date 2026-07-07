# Book Recognizer System

Book Recognizer System, also named BookVision in the frontend, is a personal practice and portfolio project for building an AI-powered full-stack web application. The main idea is simple: a user uploads a book cover image, the system recognizes the possible book, shows useful metadata, saves the search, and uses search activity to build a trending dashboard.

The project follows the revised two-month plan from `Book_Recognizer_System_Practice_Project_Plan_Revised.pdf`. The current focus is Week 1 setup and planning, while some frontend screens have already been started ahead of the Week 2 frontend milestone.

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

- React frontend project exists in `Frontend`.
- Website name and logo assets are present.
- Homepage route is implemented.
- Upload page UI is implemented with drag/drop, preview, delete, and simulated analysis.
- Book details page exists with placeholder data and store links.
- Trending dashboard exists with dummy data and filters.
- Login, signup, user profile, admin, about, and contact pages exist.
- Light/dark/system theme support exists in the frontend.
- Production frontend build was previously checked with `npm run build`.

Not completed yet:

- Project-specific planning docs are still being expanded.
- GitHub repo/project board is not confirmed in this local folder.
- Wireframes are not yet stored as project documentation.
- Sample book dataset is not yet prepared.
- Backend APIs are not implemented.
- Database schema and migrations are not implemented.
- AI/OCR recognition is not implemented.
- Upload recognition still uses simulated dummy data.
- Frontend tests and responsive test evidence are not added yet.

## Tech Stack

Current frontend:

- React
- Vite
- React Router
- CSS

Planned backend and AI stack:

- FastAPI
- PostgreSQL
- SQLAlchemy or another database layer
- OCR with EasyOCR or Tesseract
- CLIP embeddings for cover similarity
- Google Books API or Open Library API
- Pytest and Postman for backend/API testing
- Playwright or browser dev tools for end-to-end and responsive checks

## Project Structure

```text
Book Recognizer system/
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
      assets/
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

## Known Limitations

- The frontend currently uses static/dummy data.
- Recognition is simulated and does not call a backend.
- Login and signup are UI-only and do not authenticate users.
- Search history is local UI state, not stored in a database.
- Trending data is hardcoded, not calculated from real searches.
- Store links are sample external links, not real inventory integration.
- There is no backend, database, AI service, or deployment setup yet.
- The README and planning docs should be updated continuously as each week is completed.



# Week 4 Database Design + Persistence Checklist

Week 4 goal: design the BookVision database, add the first SQLAlchemy models and migrations, and replace local JSON data with database-backed book and search-history persistence.

Dates from plan: 24 Jul - 30 Jul 2026

Recommended stack for this project phase:

- PostgreSQL
- SQLAlchemy 2.x
- Alembic
- Pydantic settings
- Pytest

Implementation and verification commands are documented in `docs/api-week-4.md`. Completed boxes reflect the verified Week 4 core scope; deferred entities remain unchecked.

## 1. Database Scope and Entity Design

Goal: agree on the data BookVision needs before writing models or migrations.

<details>
<summary>Show checklist</summary>

- [x] Review the MVP data requirements in `README.md`.
- [x] Identify the core entities:
  - [x] users
  - [x] books
  - [x] book images
  - [x] recognition requests
  - [x] search history
  - [x] stores
  - [x] book-store links
  - [x] user preferences
- [x] Decide which entities are required in Week 4 and which can wait.
- [ ] Define a primary key strategy for every table.
- [ ] Define required and optional fields for every table.
- [ ] Define one-to-one, one-to-many, and many-to-many relationships.
- [x] Decide how timestamps will be stored.
- [x] Decide how ISBN values will be normalized and indexed.
- [x] Decide how recognition confidence will be stored.
- [x] Decide what should happen when related records are deleted.
- [x] Create `docs/database-design.md`.
- [x] Add an entity-relationship diagram or clear text relationship map.

</details>

Done when:

- The database entities, fields, relationships, constraints, and deferred items are documented before implementation begins.

## 2. Database Configuration

Goal: give the FastAPI backend a safe, environment-based database connection.

<details>
<summary>Show checklist</summary>

- [x] Add the required database dependencies to `Backend/requirements.txt`:
  - [x] `sqlalchemy`
  - [x] `alembic`
  - [x] PostgreSQL driver such as `psycopg`
  - [x] `pydantic-settings`
- [x] Add a settings module for backend configuration.
- [x] Read the database URL from an environment variable.
- [x] Add a local example environment file without real credentials.
- [x] Add real environment files and secrets to `.gitignore`.
- [x] Create the SQLAlchemy engine.
- [x] Create the session factory.
- [x] Add a FastAPI database-session dependency.
- [x] Ensure sessions close after each request.
- [x] Decide whether tests will use SQLite or a separate PostgreSQL database.
- [x] Document how to create and configure the local database.
- [x] Confirm the backend starts when valid database configuration is provided.
- [x] Confirm missing or invalid configuration produces a useful startup error.

</details>

Done when:

- The backend can connect to a local database without committing credentials or leaking sessions.

## 3. SQLAlchemy Models

Goal: represent the approved database design in maintainable backend models.

<details>
<summary>Show checklist</summary>

- [x] Create a shared declarative base.
- [x] Create a models package in `Backend/app/`.
- [ ] Add the Week 4 user model or a minimal user placeholder.
- [x] Add the book model.
- [ ] Add the book image model.
- [ ] Add the recognition request model.
- [x] Add the search history model.
- [ ] Add the store model.
- [ ] Add the book-store association model.
- [ ] Add the user preference model.
- [x] Add created and updated timestamps where appropriate.
- [x] Add foreign keys and ORM relationships.
- [x] Add unique constraints for fields such as ISBN where appropriate.
- [x] Add indexes for common searches and joins.
- [x] Avoid storing uploaded image binary data directly unless the design requires it.
- [x] Confirm model names and field names match `docs/database-design.md`.

</details>

Done when:

- The core database design is represented by importable SQLAlchemy models with clear relationships and constraints.

## 4. Alembic Migrations

Goal: make database schema changes repeatable and reviewable.

<details>
<summary>Show checklist</summary>

- [x] Initialize Alembic in `Backend`.
- [x] Configure Alembic to use the backend database settings.
- [x] Import model metadata into Alembic configuration.
- [x] Generate the initial schema migration.
- [x] Review the generated migration before applying it.
- [x] Confirm tables, columns, constraints, and indexes are present.
- [x] Apply the migration to a clean local database.
- [x] Run the migration downgrade once in a disposable database.
- [x] Reapply the migration after the downgrade check.
- [x] Document migration creation, upgrade, downgrade, and status commands.
- [x] Do not edit an applied migration to make future schema changes.

</details>

Done when:

- A clean database can be upgraded to the current schema and safely rolled back using documented Alembic commands.

## 5. Pydantic Schemas and API Contracts

Goal: separate API request and response shapes from database models.

<details>
<summary>Show checklist</summary>

- [x] Create a schemas package in `Backend/app/`.
- [x] Add a shared book response schema.
- [ ] Add book create and update schemas if those operations are in scope.
- [ ] Add search history create and response schemas.
- [ ] Add recognition record schemas if persistence is implemented this week.
- [x] Configure schemas to read data from ORM objects.
- [ ] Add validation for ISBN, year, confidence, and required text fields.
- [x] Exclude internal-only fields from public responses.
- [x] Add Pydantic response models to `GET /api/books`.
- [x] Add a response model to `GET /api/books/{book_id}`.
- [x] Add a response model to `GET /api/books/search`.
- [x] Confirm generated schemas appear correctly in `/docs`.

</details>

Done when:

- Database records are returned through explicit, validated API schemas instead of untyped dictionaries.

## 6. Seed Data and Book Persistence

Goal: move the current backend sample books into the database without losing the existing API behavior.

<details>
<summary>Show checklist</summary>

- [x] Create a repeatable seed command or script.
- [x] Read seed records from `Backend/app/data/sample-books.json`.
- [x] Map JSON fields to database columns.
- [x] Validate records before inserting them.
- [x] Prevent duplicate records when the seed command runs twice.
- [x] Log or report how many records were inserted, skipped, or rejected.
- [x] Replace direct JSON reads in the books route with database queries.
- [x] Keep `GET /api/books` working.
- [x] Keep `GET /api/books/{book_id}` working.
- [x] Keep `GET /api/books/search?q=...` working.
- [x] Preserve the existing `404` behavior for missing books.
- [x] Preserve case-insensitive title, author, and category search.
- [x] Decide whether the JSON file remains only as seed data or is removed later.

</details>

Done when:

- The existing books API reads seeded book records from the database and keeps its documented response behavior.

## 7. Search History Persistence

Goal: store recognition and search activity so trending data can later be calculated from real usage.

<details>
<summary>Show checklist</summary>

- [x] Define which user actions create a search-history record.
- [x] Allow anonymous history records if authentication is still deferred.
- [x] Store the matched book when one is available.
- [x] Store the original search query or extracted text where appropriate.
- [x] Store recognition confidence where appropriate.
- [x] Store the search timestamp.
- [x] Add a backend service or repository for creating history records.
- [ ] Add a search-history route if it is part of the Week 4 API scope. (Deferred; no public history read is in scope.)
- [ ] Add pagination or a safe result limit for history reads. (Deferred with the history route.)
- [x] Avoid exposing another user's history.
- [x] Connect the simulated recognition flow to history persistence.
- [x] Define how failed or unmatched recognition attempts are represented.
- [x] Document how stored history will support the trending dashboard later.

</details>

Done when:

- A recognition or book-search action can create a database record that is suitable for future history and trending features.

## 8. Database Error Handling and Safety

Goal: keep database failures predictable and protect data integrity.

<details>
<summary>Show checklist</summary>

- [x] Roll back the session after a failed write.
- [ ] Convert expected database conflicts into clear API errors.
- [x] Return `404` for missing records.
- [ ] Return `409` for applicable uniqueness conflicts.
- [x] Keep request validation errors as `422` responses.
- [x] Avoid returning raw database exceptions to clients.
- [x] Avoid logging passwords, connection strings, or other secrets.
- [x] Use parameterized ORM queries rather than building SQL strings from user input.
- [ ] Add sensible query limits to list endpoints.
- [x] Check that deletes cannot leave invalid orphan records.
- [x] Confirm database health checks do not expose credentials or internals.

</details>

Done when:

- Expected database failures return safe, consistent responses and failed writes do not leave the session unusable.

## 9. Database and API Tests

Goal: prove persistence works while keeping every test isolated and repeatable.

<details>
<summary>Show checklist</summary>

- [x] Add a test database configuration.
- [x] Override the FastAPI database dependency during tests.
- [x] Create and clean test data predictably.
- [x] Ensure tests never connect to the development or production database.
- [x] Test creating or seeding book records.
- [x] Test listing database-backed books.
- [x] Test fetching a database-backed book by ID.
- [x] Test a missing book response.
- [ ] Test title, author, and category search.
- [ ] Test duplicate ISBN or another chosen uniqueness constraint.
- [x] Test creating a search-history record.
- [x] Test anonymous history behavior if supported.
- [x] Test recognition creates history without breaking its current response.
- [ ] Test rollback behavior after a failed write.
- [x] Keep all existing Week 3 backend tests passing.
- [x] Run the frontend tests to catch API contract regressions.

</details>

Done when:

- Database tests are isolated, existing API behavior still passes, and no test depends on leftover data from another test.

## 10. Documentation and Week 4 Final Verification

Goal: close Week 4 with a reproducible database setup and an accurate project status.

<details>
<summary>Show checklist</summary>

- [x] Add the database design and relationship documentation.
- [x] Add local PostgreSQL setup instructions.
- [x] Add environment-variable instructions without secret values.
- [x] Add Alembic migration commands.
- [x] Add seed-data instructions.
- [x] Update endpoint documentation for database-backed behavior.
- [x] Create a fresh database from the documented steps.
- [x] Apply all migrations from zero.
- [x] Seed the sample books.
- [x] Start the backend.
- [x] Open `/health` and `/docs`.
- [x] Test the database-backed books endpoints.
- [x] Test recognition and search-history persistence.
- [x] Run the complete backend test suite.
- [x] Run the frontend test suite, lint, and production build.
- [x] Confirm no credentials or local database files are staged for commit.
- [x] Update `docs/project-board.md`.
- [x] Update `README.md` with the real Week 4 status and limitations.

</details>

Done when:

- Another developer can create the database, migrate it, seed it, run the app, and pass the tests by following the repository documentation.

## Suggested Order

1. Confirm database scope and document the entity design.
2. Add configuration, SQLAlchemy, and the database session.
3. Implement models and Pydantic schemas.
4. Create and verify the initial Alembic migration.
5. Seed sample books and move book reads to the database.
6. Add search-history persistence.
7. Add error handling and isolated tests.
8. Complete fresh-database verification.
9. Update API documentation, README, and project board.

import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookDetailsPage from '../pages/BookDetailsPage.jsx';

const apiBook = {
  id: 'sample-001',
  title: 'Atomic Habits',
  author: 'James Clear',
  category: 'Self Development',
  publisher: 'Avery',
  publication_year: 2018,
  language: 'English',
  isbn_10: '0735211299',
  isbn_13: '9780735211292',
  cover_image_path: null,
  cover_url: null,
  source: 'BookVision database',
  notes: 'A practical book about building better habits.',
  open_library_work_id: null,
  open_library_edition_id: null,
  metadata_last_synced_at: null,
  created_at: '2026-07-01T00:00:00Z',
  updated_at: '2026-07-01T00:00:00Z',
};

function renderDetailsPage(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <BookDetailsPage />
    </MemoryRouter>,
  );
}

describe('BookDetailsPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads and displays a backend book', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => apiBook,
    });

    renderDetailsPage(
      '/book-details?bookId=sample-001',
    );

    expect(
      screen.getByRole('heading', {
        name: /loading book/i,
      }),
    ).toBeInTheDocument();

    expect(
      await screen.findByRole('heading', {
        name: 'Atomic Habits',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(/James Clear/i)).toBeInTheDocument();
    expect(screen.getByText(/9780735211292/i)).toBeInTheDocument();

    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/books/sample-001'),
      {},
    );
  });

  it('handles a missing book ID without requesting the API', async () => {
    globalThis.fetch = vi.fn();

    renderDetailsPage('/book-details');

    expect(
      screen.getByRole('heading', {
        name: /book id required/i,
      }),
    ).toBeInTheDocument();

    expect(
      await screen.findByText(/no book id was provided/i),
    ).toBeInTheDocument();

    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('displays the not-found state for an unknown book', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({
        detail: 'Book not found',
      }),
    });

    renderDetailsPage(
      '/book-details?bookId=not-real',
    );

    expect(
      await screen.findByRole('heading', {
        name: /book not found/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /return to upload/i,
      }),
    ).toHaveAttribute('href', '/upload');
  });

  it('uses safe fallbacks for missing optional fields', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        ...apiBook,
        title: 'Incomplete Book',
        category: null,
        publisher: null,
        publication_year: null,
        language: null,
        isbn_10: null,
        isbn_13: null,
        cover_url: null,
        notes: null,
      }),
    });

    renderDetailsPage(
      '/book-details?bookId=incomplete-book',
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Incomplete Book',
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getAllByText('Not available').length,
    ).toBeGreaterThan(0);

    const cover = screen.getByRole('img', {
      name: /incomplete book cover/i,
    });

    expect(cover.getAttribute('src')).toContain(
      'Logowithouttext',
    );
  });
  it('displays an error when the backend is unavailable', async () => {
  globalThis.fetch = vi.fn().mockRejectedValue(
    new TypeError('Failed to fetch'),
  );

  renderDetailsPage(
    '/book-details?bookId=sample-001',
  );

  expect(
    await screen.findByRole('heading', {
      name: /could not load book/i,
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByText(
      /could not connect to the bookvision backend/i,
    ),
  ).toBeInTheDocument();

  expect(
    screen.getByRole('link', {
      name: /return to upload/i,
    }),
  ).toHaveAttribute('href', '/upload');
});
it('handles an empty book ID without requesting the API', async () => {
  globalThis.fetch = vi.fn();

  renderDetailsPage('/book-details?bookId=');

  expect(
    screen.getByRole('heading', {
      name: /book id required/i,
    }),
  ).toBeInTheDocument();

  expect(
    await screen.findByText(/no book id was provided/i),
  ).toBeInTheDocument();

  expect(globalThis.fetch).not.toHaveBeenCalled();
});
});
// Purpose: Verify upload validation, API submission, and recognition results.

import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UploadPage from '../pages/UploadPage.jsx';

function renderUploadPage() {
  return render(
    <MemoryRouter>
      <UploadPage />
    </MemoryRouter>,
  );
}

describe('UploadPage', () => {
  const apiRecognitionResult = {
    bookId: 'sample-001',
    title: 'Atomic Habits',
    author: 'James Clear',
    publisher: 'Avery',
    category: 'Self Development',
    confidence: '96%',
    extractedText: 'Atomic Habits James Clear Avery',
    matchSource: 'Simulated Week 3 recognition result',
    fileName: 'atomic-habits.png',
    alternativeMatches: [
      {
        bookId: 'sample-005',
        title: 'Deep Work',
        author: 'Cal Newport',
        confidence: '89%',
        reason: 'Similar self-development category',
      },
    ],
    
  };

  beforeEach(() => {
    window.sessionStorage.clear();
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => apiRecognitionResult,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the upload area', () => {
    renderUploadPage();

    expect(screen.getByText(/choose or drop book cover/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /analyze cover/i })).toBeDisabled();
  });

  it('rejects unsupported files', () => {
    const { container } = renderUploadPage();
    const input = container.querySelector('#book-cover');
    const file = new File(['not an image'], 'notes.txt', { type: 'text/plain' });

    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText(/please upload a png, jpg, jpeg, or webp image/i)).toBeInTheDocument();
  });

  it('rejects oversized image files', () => {
    const { container } = renderUploadPage();
    const input = container.querySelector('#book-cover');
    const file = new File(['cover'], 'large-cover.png', { type: 'image/png' });

    Object.defineProperty(file, 'size', {
      value: 6 * 1024 * 1024,
    });

    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText(/please upload an image smaller than 5 mb/i)).toBeInTheDocument();
  });

  it('shows the backend recognition result after analysis', async () => {
    const { container } = renderUploadPage();
    const input = container.querySelector('#book-cover');
    const file = new File(['cover'], 'atomic-habits.png', { type: 'image/png' });

    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText('atomic-habits.png')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /analyze cover/i }));

    expect(
    screen.getByRole('button', {
      name: /analyzing/i,
     }),
    ).toBeDisabled();

    expect(screen.getByText(/analyzing the uploaded cover/i)).toBeInTheDocument();

    expect(globalThis.fetch).toHaveBeenCalledWith(
      'http://127.0.0.1:8000/api/recognition/book-cover',
      expect.objectContaining({
        method: 'POST',
        body: expect.any(FormData),
      }),
    );

    expect(await screen.findByRole('heading', { name: /best match/i })).toBeInTheDocument();
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    expect(screen.getByText(/alternative matches/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view book details/i })).toHaveAttribute(
      'href',
      '/book-details?bookId=sample-001',
    );
  });
  it('displays the backend no-match message', async () => {
    globalThis.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({
        detail: 'No confident book match was found',
      }),
    });

    const { container } = renderUploadPage();
    const input = container.querySelector('#book-cover');
    const file = new File(
      ['unknown cover'],
      'unknown.png',
      { type: 'image/png' },
    );

    fireEvent.change(input, {
      target: { files: [file] },
    });

    fireEvent.click(
      screen.getByRole('button', {
        name: /analyze cover/i,
      }),
    );

    expect(
     await screen.findByRole('alert'),
    ).toHaveTextContent(
      'No confident book match was found',
    );

    expect(
      screen.queryByRole('heading', {
          name: /best match/i,
        }),
      ).not.toBeInTheDocument();
    }); 
    it('allows retrying after a network failure', async () => {
  globalThis.fetch
    .mockRejectedValueOnce(
      new TypeError('Failed to fetch'),
    )
    .mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => apiRecognitionResult,
    });

  const { container } = renderUploadPage();
  const input = container.querySelector('#book-cover');
  const file = new File(
    ['book cover'],
    'retry.png',
    { type: 'image/png' },
  );

  fireEvent.change(input, {
    target: { files: [file] },
  });

  fireEvent.click(
    screen.getByRole('button', {
      name: /analyze cover/i,
    }),
  );

  expect(
    await screen.findByRole('alert'),
  ).toHaveTextContent(
    /could not connect to the bookvision backend/i,
  );

  const retryButton = screen.getByRole('button', {
    name: /analyze cover/i,
  });

  expect(retryButton).toBeEnabled();

  fireEvent.click(retryButton);

  expect(
    await screen.findByRole('heading', {
      name: /best match/i,
    }),
  ).toBeInTheDocument();

  expect(globalThis.fetch).toHaveBeenCalledTimes(2);
});
    
    it('handles an external-only result without a broken link', async () => {
  globalThis.fetch.mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => ({
      ...apiRecognitionResult,
      bookId: null,
      author: null,
      publisher: null,
      category: null,
      alternativeMatches: [],
    }),
  });

  const { container } = renderUploadPage();
  const input = container.querySelector('#book-cover');
  const file = new File(
    ['external cover'],
    'external.png',
    { type: 'image/png' },
  );

  fireEvent.change(input, {
    target: { files: [file] },
  });

  fireEvent.click(
    screen.getByRole('button', {
      name: /analyze cover/i,
    }),
  );

  expect(
    await screen.findByRole('heading', {
      name: /best match/i,
    }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('link', {
      name: /view book details/i,
    }),
  ).not.toBeInTheDocument();

  expect(
    screen.getByText(/local details are unavailable/i),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', {
      name: /alternative matches/i,
    }),
  ).not.toBeInTheDocument();

  expect(
    screen.getAllByText('Not available').length,
  ).toBeGreaterThan(0);
});

it('renders alternatives without local IDs as text', async () => {
  globalThis.fetch.mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => ({
      ...apiRecognitionResult,
      alternativeMatches: [
        {
          bookId: null,
          title: 'External Match',
          author: 'Unknown Author',
          confidence: '65%',
          reason: 'External metadata result',
        },
        {
          bookId: null,
          title: 'External Match',
          author: 'Unknown Author',
          confidence: '60%',
          reason: 'Another external result',
        },
      ],
    }),
  });

  const { container } = renderUploadPage();
  const input = container.querySelector('#book-cover');
  const file = new File(
    ['cover'],
    'alternatives.png',
    { type: 'image/png' },
  );

  fireEvent.change(input, {
    target: { files: [file] },
  });

  fireEvent.click(
    screen.getByRole('button', {
      name: /analyze cover/i,
    }),
  );

  expect(
    await screen.findByRole('heading', {
      name: /alternative matches/i,
    }),
  ).toBeInTheDocument();

  expect(
    screen.getAllByText('External Match'),
  ).toHaveLength(2);

  expect(
    screen.queryAllByRole('link', {
      name: 'External Match',
    }),
  ).toHaveLength(0);
});

  it('restores the recognition result during the same session', async () => {
    const firstRender = renderUploadPage();
    const input = firstRender.container.querySelector(
      '#book-cover',
    );
    const file = new File(
      ['book cover'],
      'saved-result.png',
      { type: 'image/png' },
    );

    fireEvent.change(input, {
      target: { files: [file] },
    });

    fireEvent.click(
      screen.getByRole('button', {
        name: /analyze cover/i,
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: /best match/i,
      }),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        window.sessionStorage.getItem(
          'bookvision-analysis-result',
        ),
      ).not.toBeNull();
    });

    firstRender.unmount();

    renderUploadPage();

    expect(
      screen.getByRole('heading', {
        name: /best match/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Atomic Habits'),
    ).toBeInTheDocument();

    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });
});

// Purpose: Verify upload validation, API submission, and recognition results.

import { fireEvent, render, screen } from '@testing-library/react';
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
});

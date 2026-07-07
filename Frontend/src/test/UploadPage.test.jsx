import { act, fireEvent, render, screen } from '@testing-library/react';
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
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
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

  it('shows the simulated recognition result after analysis', async () => {
    const { container } = renderUploadPage();
    const input = container.querySelector('#book-cover');
    const file = new File(['cover'], 'atomic-habits.png', { type: 'image/png' });

    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText('atomic-habits.png')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /analyze cover/i }));

    expect(screen.getByText(/analyzing the uploaded cover/i)).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(1200);
    });

    expect(screen.getByRole('heading', { name: /best match/i })).toBeInTheDocument();
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    expect(screen.getByText(/alternative matches/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view book details/i })).toHaveAttribute(
      'href',
      '/book-details?bookId=sample-001',
    );
  });
});

// Purpose: Verify trending-book rendering and category filtering.

import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TrendingDashboardPage from '../pages/TrendingDashboardPage.jsx';

function renderTrendingDashboard() {
  return render(
    <MemoryRouter>
      <TrendingDashboardPage />
    </MemoryRouter>,
  );
}

describe('TrendingDashboardPage', () => {
  it('renders sample books', () => {
    renderTrendingDashboard();

    expect(screen.getAllByText('Atomic Habits').length).toBeGreaterThan(0);
    expect(screen.getByText('The Psychology of Money')).toBeInTheDocument();
  });

  it('filters books by category', () => {
    renderTrendingDashboard();

    fireEvent.change(screen.getByLabelText(/category/i), {
      target: { value: 'Finance' },
    });

    const table = screen.getByRole('table');

    expect(within(table).getByText('The Psychology of Money')).toBeInTheDocument();
    expect(within(table).queryByText('Atomic Habits')).not.toBeInTheDocument();
  });
});

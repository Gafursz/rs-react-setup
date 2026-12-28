import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeButton, ThemeProvider } from './Theme';

function renderTheme() {
  return render(
    <ThemeProvider>
      <ThemeButton />
    </ThemeProvider>,
  );
}

describe('Shop theme', () => {
  it('switches the whole page between light and dark using one button', async () => {
    const user = userEvent.setup();
    renderTheme();

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('starts in light mode again when the app remounts', async () => {
    const user = userEvent.setup();
    const { unmount } = renderTheme();
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    unmount();

    renderTheme();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});

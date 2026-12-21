import { test, expect } from '@playwright/test';
import { mockCharacterApi } from './mock-api';

test('searches for characters and resets pagination', async ({ page }) => {
  await mockCharacterApi(page);

  await page.goto('/?page=2');

  const searchInput = page.getByRole('searchbox', {
    name: 'Search characters',
  });

  await searchInput.fill('rick');

  await searchInput.press('Enter');

  await expect(page).toHaveURL('/?page=1&search=rick');

  await expect(page.getByRole('link', { name: 'Rick Sanchez', exact: true })).toBeVisible();

  await page.reload();

  await expect(page).toHaveURL('/?page=1&search=rick');

  await expect(searchInput).toHaveValue('rick');
});

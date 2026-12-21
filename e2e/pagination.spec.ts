import { test, expect } from '@playwright/test';
import { mockCharacterApi } from './mock-api';

test('navigates between character pages', async ({ page }) => {
  await mockCharacterApi(page);

  // Inside each test,  `await page.goto(...)`. It registers the mock before the app requests data. It stays active through reloads in that test.

  await page.goto('/');

  await expect(page).toHaveURL('/?page=1');

  await expect(page.getByRole('button', { name: 'Previous page' })).toBeDisabled();

  await page.getByRole('button', { name: 'Next page' }).click();

  await expect(page).toHaveURL('/?page=2');

  await expect(page.getByRole('button', { name: 'Previous page' })).toBeEnabled();

  await page.reload();

  await expect(page).toHaveURL('/?page=2');

  await expect(page.getByRole('button', { name: 'Page 2', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );

  await page.getByRole('button', { name: 'Previous page' }).click();

  await expect(page).toHaveURL('/?page=1');

  await expect(page.getByRole('button', { name: 'Previous page' })).toBeDisabled();
});

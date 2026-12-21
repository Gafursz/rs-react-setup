import { test, expect } from '@playwright/test';

test('displays a 404 page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-page');

  await expect(page.getByRole('heading', { name: 'Lost in another dimension?' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to characters' }).click();

  await expect(page).toHaveURL('/?page=1');

  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

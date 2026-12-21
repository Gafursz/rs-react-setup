import { test, expect } from '@playwright/test';
import { mockCharacterApi } from './mock-api';

test('opens and closes character details', async ({ page }) => {
  await mockCharacterApi(page);

  await page.goto('/?page=1&search=rick');

  await page.getByRole('link', { name: 'Rick Sanchez', exact: true }).click();

  await expect(page).toHaveURL('/details/1?page=1&search=rick');

  await expect(page.getByRole('complementary', { name: 'Character details' })).toBeVisible();

  await page.getByRole('link', { waituntil: 5000, name: 'Close details' }).click();

  await expect(page).toHaveURL('/?page=1&search=rick');

  await expect(page.getByRole('complementary', { name: 'Character details' })).toBeHidden();
});

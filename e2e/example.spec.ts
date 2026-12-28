import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /mini-shop/iu })).toBeVisible();
});

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
});

test('adds the selected product to an empty cart', async ({ page }) => {
  await expect(page.getByRole('heading', { name: /mini-shop/iu })).toBeVisible();
  const cart = page.getByRole('button', { name: /^Cart/iu });
  await expect(cart).toContainText('$0.00');

  const product = page.getByRole('article').first();
  const title = await product.getByRole('heading').innerText();
  const price = await product.getByText(/^\$/u).innerText();
  await product.getByRole('button', { name: 'Add to cart' }).click();
  await expect(cart).toContainText(price);
  await cart.click();

  const panel = page.getByRole('complementary', { name: 'Your cart' });
  await expect(panel.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(panel.getByText('Total (1 item)')).toBeVisible();
});

test('increases and decreases quantity and removes the last unit', async ({ page }) => {
  const product = page.getByRole('article').first();
  await product.getByRole('button', { name: 'Add to cart' }).click();
  const cart = page.getByRole('button', { name: /^Cart/iu });
  await cart.click();

  const panel = page.getByRole('complementary', { name: 'Your cart' });
  const decrease = panel.getByRole('button', { name: /Decrease quantity/iu });
  await panel.getByRole('button', { name: /Increase quantity/iu }).click();
  await expect(panel.getByText('Total (2 items)')).toBeVisible();
  await expect(product.getByRole('status')).toHaveText('2');

  await decrease.click();
  await expect(panel.getByText('Total (1 item)')).toBeVisible();
  await expect(product.getByRole('status')).toHaveText('1');
  await decrease.click();
  await expect(panel.getByText('Your cart is empty')).toBeVisible();
  await expect(cart).toContainText('$0.00');
});

test('keeps the same cart across category navigation and reload', async ({ page }) => {
  test.setTimeout(60000);
  const product = page.getByRole('article').first();
  const title = await product.getByRole('heading').innerText();
  await product.getByRole('button', { name: 'Add to cart' }).click();
  await product.getByRole('button', { name: /Increase quantity/iu }).click();
  const cart = page.getByRole('button', { name: /^Cart/iu });
  const total = await cart.getByText(/^\$/u).innerText();

  await page.getByRole('link', { name: 'Electronics' }).click();
  const category = page.getByRole('heading', { name: 'Electronics', exact: true });
  await expect(category).toBeVisible({ timeout: 15000 });
  await expect(cart).toContainText(total);
  await cart.click();
  const panel = page.getByRole('complementary', { name: 'Your cart' });
  const item = panel.getByRole('heading', { name: title, exact: true });
  await expect(item).toBeVisible();
  await expect(panel.getByText('Total (2 items)')).toBeVisible();

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(category).toBeVisible({ timeout: 15000 });
  await expect(cart).toContainText(total);
  await cart.click();
  await expect(item).toBeVisible();
  await expect(panel.getByText('Total (2 items)')).toBeVisible();
});

test('switches the page from light to dark and back', async ({ page }) => {
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'light');
  const lightBackground = await root.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(root).not.toHaveCSS('background-color', lightBackground);
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).toHaveCSS('background-color', lightBackground);
});

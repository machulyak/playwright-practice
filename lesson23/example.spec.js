const { test, expect } = require('@playwright/test');

test('навчальний тест відкриває сторінку Example Domain', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveTitle('Example Domain');
  await expect(page.getByRole('link', { name: 'Learn more' })).toBeVisible();
});

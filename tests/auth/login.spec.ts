import { test, expect } from '@playwright/test';

test('Открыть страницу авторизации', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/saucedemo/);
});

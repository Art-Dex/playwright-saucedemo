import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/users';

test('Успешная авторизация', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(users.standard.username, users.standard.password);

  await expect(page).toHaveURL(/inventory/);
});

test('Не успешная авторизация', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('wrong', 'wrong');

  await expect(await loginPage.getErrorText()).toContain(
    'Epic sadface: Username and password do not match any user in this service',
  );
});

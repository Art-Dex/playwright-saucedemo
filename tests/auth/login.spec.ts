import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/users';

test('Успешная авторизация', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(users.standard.username, users.standard.password);

  await expect(page).toHaveURL(/inventory/);
});

test.describe('Авторизация с не правильными данными', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('Не успешная авторизация  при вводе не верного логина и пароля', async ({ page }) => {
    await loginPage.login('wrong', 'wrong');

    await expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    await expect(await loginPage.getErrorText()).toContain(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('Не успешная авторизация, если оставить поле с логиным пустым', async ({ page }) => {
    await loginPage.login('', users.standard.password);

    await expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    await expect(await loginPage.getErrorText()).toContain('Epic sadface: Username is required');
  });

  test('Не успешная авторизация, если оставить поле с паролем пустым', async ({ page }) => {
    await loginPage.login(users.standard.username, '');

    await expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    await expect(await loginPage.getErrorText()).toContain('Epic sadface: Password is required');
  });

  test('Не успешная авторизация, если оставить поля с логином и паролем пустыми', async ({
    page,
  }) => {
    await loginPage.login('', '');

    await expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    await expect(await loginPage.getErrorText()).toContain('Epic sadface: Username is required');
  });
});

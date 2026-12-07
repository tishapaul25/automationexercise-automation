// tests/ui/login.spec.js : UI tests for the Login and Logout features
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { uniqueEmail, buildUser } = require('../../utils/helpers');

test.describe('Login and Logout', () => {
  // We create ONE user through the API before the tests (fast, no clicking)...
  const user = buildUser(uniqueEmail('login'));

  test.beforeAll(async ({ playwright }) => {
    const api = await playwright.request.newContext({ baseURL: process.env.BASE_URL || 'https://automationexercise.com' });
    await api.post('/api/createAccount', { form: user });
    await api.dispose();
  });

  // ...and delete it after all tests, so no junk is left behind.
  test.afterAll(async ({ playwright }) => {
    const api = await playwright.request.newContext({ baseURL: process.env.BASE_URL || 'https://automationexercise.com' });
    await api.delete('/api/deleteAccount', { form: { email: user.email, password: user.password } });
    await api.dispose();
  });

  test('AE_UI_001 Login with incorrect email and password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong_user@example.com', 'wrongpass');
    await expect(loginPage.loginError).toBeVisible();
  });

  test('AE_UI_002 Login with correct email and password succeeds', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(loginPage.loggedInAs).toContainText(user.name);
  });

  test('AE_UI_003 Logout returns the user to the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(loginPage.loggedInAs).toBeVisible();
    await loginPage.logoutLink.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
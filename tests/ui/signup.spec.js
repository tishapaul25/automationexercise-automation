// tests/ui/signup.spec.js : UI tests for registration
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { SignupPage } = require('../../pages/SignupPage');
const { uniqueEmail, buildUser } = require('../../utils/helpers');

test.describe('Register user', () => {
  test('AE_UI_004 Register a new user and then delete the account', async ({ page }) => {
    const user = buildUser(uniqueEmail('signup'));
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    await loginPage.goto();
    await loginPage.startSignup(user.name, user.email);

    await expect(signupPage.heading).toBeVisible();
    await signupPage.fillAccountInformation(user);

    await expect(signupPage.accountCreated).toContainText('Account Created!');
    await signupPage.continueButton.click();
    await expect(loginPage.loggedInAs).toContainText(user.name);

    // Clean up: delete the account we just created
    await signupPage.deleteLink.click();
    await expect(signupPage.accountDeleted).toContainText('Account Deleted!');
  });

  test('AE_UI_005 Register with an existing email shows an error', async ({ page, request }) => {
    const user = buildUser(uniqueEmail('exists'));
    // Arrange: make sure this email already exists (API is faster than clicking)
    await request.post('/api/createAccount', { form: user });

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.startSignup(user.name, user.email);
    await expect(loginPage.signupError).toBeVisible();

    // Clean up
    await request.delete('/api/deleteAccount', { form: { email: user.email, password: user.password } });
  });
});
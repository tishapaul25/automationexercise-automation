// pages/LoginPage.js : Page Object for https://automationexercise.com/login
// A Page Object keeps all locators of ONE page in ONE place.
const { blockAds, dismissConsent } = require('../utils/helpers');

class LoginPage {
  constructor(page) {
    this.page = page;
    // "Login to your account" form
    this.loginEmail = page.locator('[data-qa="login-email"]');
    this.loginPassword = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    // "New User Signup!" form
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    // Messages and links
    this.loginError = page.getByText('Your email or password is incorrect!');
    this.signupError = page.getByText('Email Address already exist!');
    this.loggedInAs = page.locator('a', { hasText: 'Logged in as' });
    this.logoutLink = page.locator('a[href="/logout"]');
  }

  async goto() {
    await blockAds(this.page);
    await this.page.goto('/login');
    await dismissConsent(this.page);
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async startSignup(name, email) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
}

module.exports = { LoginPage };
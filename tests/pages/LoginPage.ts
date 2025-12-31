import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginButton: Locator;
  readonly signupName: Locator;
  readonly signupEmail: Locator;
  readonly signupButton: Locator;
  readonly loginForm: Locator;
  readonly signupForm: Locator;
  readonly errorMessage: Locator;
  readonly newUserSignupHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginEmail = page.locator('input[data-qa="login-email"]');
    this.loginPassword = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.signupName = page.locator('input[data-qa="signup-name"]');
    this.signupEmail = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
    this.loginForm = page.locator('.login-form');
    this.signupForm = page.locator('.signup-form');
    this.errorMessage = page.locator('.login-form p');
    this.newUserSignupHeading = page.locator('.signup-form h2');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(email: string, password: string) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async signup(name: string, email: string) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }

  async isLoginFormVisible(): Promise<boolean> {
    return await this.loginForm.isVisible().catch(() => false);
  }

  async isSignupFormVisible(): Promise<boolean> {
    return await this.signupForm.isVisible().catch(() => false);
  }
}


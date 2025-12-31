import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly header: Locator;
  readonly signupLoginLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly contactUsLink: Locator;
  readonly testCasesLink: Locator;
  readonly apiTestingLink: Locator;
  readonly loggedInAs: Locator;
  readonly deleteAccountLink: Locator;
  readonly logoutLink: Locator;
  readonly subscriptionEmail: Locator;
  readonly subscriptionButton: Locator;
  readonly subscriptionSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header');
    this.signupLoginLink = page.getByRole('link', { name: /signup|login/i });
    this.productsLink = page.getByRole('link', { name: /products/i });
    this.cartLink = page.getByRole('link', { name: /cart/i });
    this.contactUsLink = page.getByRole('link', { name: /contact us/i });
    this.testCasesLink = page.getByRole('link', { name: /test cases/i });
    this.apiTestingLink = page.getByRole('link', { name: /api testing/i });
    this.loggedInAs = page.locator('text=/logged in as/i');
    this.deleteAccountLink = page.getByRole('link', { name: /delete account/i });
    this.logoutLink = page.getByRole('link', { name: /logout/i });
    this.subscriptionEmail = page.locator('#susbscribe_email');
    this.subscriptionButton = page.locator('#subscribe');
    this.subscriptionSuccessMessage = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  async clickProducts() {
    await this.productsLink.click();
  }

  async clickCart() {
    await this.cartLink.click();
  }

  async clickContactUs() {
    await this.contactUsLink.click();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.loggedInAs.isVisible().catch(() => false);
  }

  async getLoggedInUsername(): Promise<string | null> {
    if (await this.isLoggedIn()) {
      const text = await this.loggedInAs.textContent();
      return text ? text.replace(/logged in as/i, '').trim() : null;
    }
    return null;
  }

  async logout() {
    if (await this.isLoggedIn()) {
      await this.logoutLink.click();
    }
  }

  async subscribe(email: string) {
    await this.subscriptionEmail.fill(email);
    await this.subscriptionButton.click();
  }
}


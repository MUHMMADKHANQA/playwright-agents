import { Page, Locator } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly titleMr: Locator;
  readonly titleMrs: Locator;
  readonly name: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly dobDay: Locator;
  readonly dobMonth: Locator;
  readonly dobYear: Locator;
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly company: Locator;
  readonly address: Locator;
  readonly address2: Locator;
  readonly country: Locator;
  readonly state: Locator;
  readonly city: Locator;
  readonly zipcode: Locator;
  readonly mobileNumber: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.name = page.locator('#name');
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.dobDay = page.locator('#days');
    this.dobMonth = page.locator('#months');
    this.dobYear = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.company = page.locator('#company');
    this.address = page.locator('#address1');
    this.address2 = page.locator('#address2');
    this.country = page.locator('#country');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.zipcode = page.locator('#zipcode');
    this.mobileNumber = page.locator('#mobile_number');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedMessage = page.locator('h2[data-qa="account-created"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async fillAccountInformation(data: {
    title?: 'Mr' | 'Mrs';
    password: string;
    day?: string;
    month?: string;
    year?: string;
    newsletter?: boolean;
    specialOffers?: boolean;
  }) {
    if (data.title) {
      await (data.title === 'Mr' ? this.titleMr : this.titleMrs).check();
    }
    if (data.password) {
      await this.password.fill(data.password);
    }
    if (data.day) {
      await this.dobDay.selectOption(data.day);
    }
    if (data.month) {
      await this.dobMonth.selectOption(data.month);
    }
    if (data.year) {
      await this.dobYear.selectOption(data.year);
    }
    if (data.newsletter) {
      await this.newsletterCheckbox.check();
    }
    if (data.specialOffers) {
      await this.specialOffersCheckbox.check();
    }
  }

  async fillAddressInformation(data: {
    firstName: string;
    lastName: string;
    company?: string;
    address: string;
    address2?: string;
    country?: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  }) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    if (data.company) {
      await this.company.fill(data.company);
    }
    await this.address.fill(data.address);
    if (data.address2) {
      await this.address2.fill(data.address2);
    }
    if (data.country) {
      await this.country.selectOption(data.country);
    }
    await this.state.fill(data.state);
    await this.city.fill(data.city);
    await this.zipcode.fill(data.zipcode);
    await this.mobileNumber.fill(data.mobileNumber);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }

  async continue() {
    await this.continueButton.click();
  }

  async isAccountCreated(): Promise<boolean> {
    return await this.accountCreatedMessage.isVisible().catch(() => false);
  }
}


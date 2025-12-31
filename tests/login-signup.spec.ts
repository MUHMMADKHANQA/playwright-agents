import { test, expect } from './fixtures';

test.describe('Login and Signup', () => {
  test('should display login and signup forms', async ({ homePage, loginPage }) => {
    await homePage.goto();
    await homePage.clickSignupLogin();
    
    await expect(loginPage.loginForm).toBeVisible();
    await expect(loginPage.signupForm).toBeVisible();
  });

  test('should show error for invalid login', async ({ homePage, loginPage }) => {
    await homePage.goto();
    await homePage.clickSignupLogin();
    await loginPage.login('invalid@email.com', 'wrongpassword');
    
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('should allow user signup', async ({ homePage, loginPage, signupPage }) => {
    await homePage.goto();
    await homePage.clickSignupLogin();
    
    const timestamp = Date.now();
    const name = `Test User ${timestamp}`;
    const email = `testuser${timestamp}@example.com`;
    
    await loginPage.signup(name, email);
    
    await signupPage.fillAccountInformation({
      title: 'Mr',
      password: 'TestPassword123',
      day: '1',
      month: '1',
      year: '1990',
      newsletter: true,
    });
    
    await signupPage.fillAddressInformation({
      firstName: 'Test',
      lastName: 'User',
      company: 'Test Company',
      address: '123 Test Street',
      address2: 'Apt 4B',
      country: 'United States',
      state: 'California',
      city: 'Los Angeles',
      zipcode: '90001',
      mobileNumber: '1234567890',
    });
    
    await signupPage.createAccount();
    await expect(signupPage.accountCreatedMessage).toBeVisible({ timeout: 10000 });
    await signupPage.continue();
    await expect(homePage.loggedInAs).toBeVisible();
  });

  test('should logout successfully', async ({ homePage }) => {
    await homePage.goto();
    const isLoggedIn = await homePage.isLoggedIn();
    
    if (isLoggedIn) {
      await homePage.logout();
      const stillLoggedIn = await homePage.isLoggedIn();
      expect(stillLoggedIn).toBe(false);
    }
  });
});


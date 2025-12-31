import { test, expect } from './fixtures';

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ homePage }) => {
    await homePage.goto();
    
    await expect(homePage.header).toBeVisible();
    await expect(homePage.signupLoginLink).toBeVisible();
    await expect(homePage.productsLink).toBeVisible();
  });

  test('should navigate to products page', async ({ homePage, productsPage }) => {
    await homePage.goto();
    await homePage.clickProducts();
    
    await expect(productsPage.productsHeading).toBeVisible();
  });

  test('should navigate to cart page', async ({ homePage, cartPage }) => {
    await homePage.goto();
    await homePage.clickCart();
    
    const isEmpty = await cartPage.isEmpty();
    const hasItems = await cartPage.cartTable.isVisible().catch(() => false);
    expect(isEmpty || hasItems).toBe(true);
  });

  test('should subscribe to newsletter', async ({ homePage }) => {
    await homePage.goto();
    await homePage.subscriptionEmail.scrollIntoViewIfNeeded();
    
    const testEmail = `test${Date.now()}@example.com`;
    await homePage.subscribe(testEmail);
    
    await expect(homePage.subscriptionSuccessMessage).toBeVisible({ timeout: 5000 });
  });
});


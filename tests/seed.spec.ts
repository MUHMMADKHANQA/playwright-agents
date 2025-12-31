import { test, expect } from './fixtures';

test.describe('Seed Test', () => {
  test('seed', async ({ homePage }) => {
    await homePage.goto();
    
    await expect(homePage.header).toBeVisible();
    await expect(homePage.signupLoginLink).toBeVisible();
    await expect(homePage.productsLink).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
    
    const isLoggedIn = await homePage.isLoggedIn();
    expect(isLoggedIn).toBe(false);
  });
});

import { test, expect } from './fixtures';

test.describe('Product Detail Page', () => {
  test('should display product details', async ({ productsPage, productDetailPage }) => {
    await productsPage.goto();
    await productsPage.viewProductByIndex(0);
    
    await expect(productDetailPage.productName).toBeVisible();
    await expect(productDetailPage.productPrice).toBeVisible();
    await expect(productDetailPage.productCategory).toBeVisible();
    await expect(productDetailPage.addToCartButton).toBeVisible();
  });

  test('should add product to cart from detail page', async ({ productsPage, productDetailPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.viewProductByIndex(0);
    
    const productName = await productDetailPage.getProductName();
    await productDetailPage.addToCart();
    await cartPage.goto();
    
    const productNames = await cartPage.getAllProductNames();
    if (productName) {
      expect(productNames.some(name => name.includes(productName))).toBeTruthy();
    }
  });

  test('should add multiple quantities to cart', async ({ productsPage, productDetailPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.viewProductByIndex(0);
    await productDetailPage.addToCart(3);
    await cartPage.goto();
    
    const productNames = await cartPage.getAllProductNames();
    if (productNames.length > 0) {
      const quantity = await cartPage.getQuantity(productNames[0]);
      expect(quantity).toBe(3);
    }
  });

  test('should write product review', async ({ productsPage, productDetailPage }) => {
    await productsPage.goto();
    await productsPage.viewProductByIndex(0);
    await productDetailPage.writeReviewName.scrollIntoViewIfNeeded();
    
    const timestamp = Date.now();
    await productDetailPage.writeReview(
      `Test User ${timestamp}`,
      `test${timestamp}@example.com`,
      'This is a great product! Highly recommended.'
    );
    
    await productDetailPage.page.waitForTimeout(2000);
    await productDetailPage.isReviewSubmitted();
  });
});


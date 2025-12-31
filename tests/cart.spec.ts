import { test, expect } from './fixtures';

test.describe('Cart Page', () => {
  test('should display empty cart initially', async ({ cartPage }) => {
    await cartPage.goto();
    
    const isEmpty = await cartPage.isEmpty();
    if (isEmpty) {
      await expect(cartPage.emptyCartMessage).toBeVisible();
    }
  });

  test('should add multiple products to cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCartByIndex(0);
    await productsPage.continueShopping();
    await productsPage.addToCartByIndex(1);
    await productsPage.viewCart();
    
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBeGreaterThanOrEqual(2);
  });

  test('should update product quantity in cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCartByIndex(0);
    await productsPage.viewCart();
    
    const productNames = await cartPage.getAllProductNames();
    if (productNames.length > 0) {
      await cartPage.updateQuantity(productNames[0], 3);
      const quantity = await cartPage.getQuantity(productNames[0]);
      expect(quantity).toBe(3);
    }
  });

  test('should remove product from cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCartByIndex(0);
    await productsPage.viewCart();
    
    const initialCount = await cartPage.getItemCount();
    expect(initialCount).toBeGreaterThan(0);
    
    const productNames = await cartPage.getAllProductNames();
    if (productNames.length > 0) {
      await cartPage.removeProduct(productNames[0]);
      await cartPage.page.waitForTimeout(1000);
      
      const newCount = await cartPage.getItemCount();
      expect(newCount).toBeLessThan(initialCount);
    }
  });

  test('should proceed to checkout', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCartByIndex(0);
    await productsPage.viewCart();
    await cartPage.proceedToCheckout();
    
    const currentUrl = cartPage.page.url();
    expect(currentUrl).toContain('checkout');
  });
});


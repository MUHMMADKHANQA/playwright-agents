import { test, expect } from './fixtures';

test.describe('Products Page', () => {
  test('should display all products', async ({ productsPage }) => {
    await productsPage.goto();
    
    await expect(productsPage.productsHeading).toBeVisible();
    const productCount = await productsPage.productItems.count();
    expect(productCount).toBeGreaterThan(0);
  });

  test('should search for products', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.searchProduct('top');
    
    const products = await productsPage.productItems.all();
    expect(products.length).toBeGreaterThan(0);
  });

  test('should add product to cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCartByIndex(0);
    await productsPage.viewCart();
    
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('should view product details', async ({ productsPage, productDetailPage }) => {
    await productsPage.goto();
    await productsPage.viewProductByIndex(0);
    
    await expect(productDetailPage.productName).toBeVisible();
    await expect(productDetailPage.productPrice).toBeVisible();
    await expect(productDetailPage.addToCartButton).toBeVisible();
  });

  test('should filter products by category', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.filterByCategory('Women');
    
    const productCount = await productsPage.productItems.count();
    expect(productCount).toBeGreaterThan(0);
  });

  test('should filter products by brand', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.filterByBrand('Polo');
    
    const productCount = await productsPage.productItems.count();
    expect(productCount).toBeGreaterThan(0);
  });
});


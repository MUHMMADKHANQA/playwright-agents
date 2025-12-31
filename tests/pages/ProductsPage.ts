import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productsHeading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productItems: Locator;
  readonly viewProductButtons: Locator;
  readonly addToCartButtons: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartButton: Locator;
  readonly categoryWomen: Locator;
  readonly categoryMen: Locator;
  readonly categoryKids: Locator;
  readonly brandPolo: Locator;
  readonly brandHm: Locator;
  readonly brandMadame: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeading = page.locator('h2.title');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productItems = page.locator('.product-image-wrapper');
    this.viewProductButtons = page.locator('a:has-text("View Product")');
    this.addToCartButtons = page.locator('.product-overlay .add-to-cart');
    this.continueShoppingButton = page.locator('.modal-footer button:has-text("Continue Shopping")');
    this.viewCartButton = page.locator('.modal-footer a:has-text("View Cart")');
    this.categoryWomen = page.locator('a[href="#Women"]');
    this.categoryMen = page.locator('a[href="#Men"]');
    this.categoryKids = page.locator('a[href="#Kids"]');
    this.brandPolo = page.locator('a[href="/brand_products/Polo"]');
    this.brandHm = page.locator('a[href="/brand_products/H&M"]');
    this.brandMadame = page.locator('a[href="/brand_products/Madame"]');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/products');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchProduct(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
    await this.searchButton.click();
  }

  getProductByIndex(index: number): Locator {
    return this.productItems.nth(index);
  }

  getProductByName(productName: string): Locator {
    return this.productItems.filter({ hasText: productName });
  }

  async addToCartByIndex(index: number) {
    const product = this.getProductByIndex(index);
    await product.hover();
    const addToCart = product.locator('.add-to-cart');
    await addToCart.click();
  }

  async addToCartByName(productName: string) {
    const product = this.getProductByName(productName);
    await product.hover();
    const addToCart = product.locator('.add-to-cart');
    await addToCart.click();
  }

  async viewProductByIndex(index: number) {
    const product = this.getProductByIndex(index);
    await product.locator('a:has-text("View Product")').click();
  }

  async viewProductByName(productName: string) {
    const product = this.getProductByName(productName);
    await product.locator('a:has-text("View Product")').click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async viewCart() {
    await this.viewCartButton.click();
  }

  async getAllProductNames(): Promise<string[]> {
    const products = await this.productItems.all();
    const names: string[] = [];
    for (const product of products) {
      const name = await product.locator('p').first().textContent();
      if (name) names.push(name.trim());
    }
    return names;
  }

  async filterByCategory(category: 'Women' | 'Men' | 'Kids') {
    switch (category) {
      case 'Women':
        await this.categoryWomen.click();
        break;
      case 'Men':
        await this.categoryMen.click();
        break;
      case 'Kids':
        await this.categoryKids.click();
        break;
    }
  }

  async filterByBrand(brand: 'Polo' | 'H&M' | 'Madame') {
    switch (brand) {
      case 'Polo':
        await this.brandPolo.click();
        break;
      case 'H&M':
        await this.brandHm.click();
        break;
      case 'Madame':
        await this.brandMadame.click();
        break;
    }
  }
}


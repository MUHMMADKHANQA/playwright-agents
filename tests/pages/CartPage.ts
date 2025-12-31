import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartTable: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.cartTable = page.locator('#cart_info_table').or(page.locator('.cart_info'));
    this.proceedToCheckoutButton = page.locator('a.check_out');
    this.continueShoppingButton = page.locator('a:has-text("Continue Shopping")');
    this.emptyCartMessage = page.locator('span:has-text("Cart is empty")').or(page.locator('p:has-text("Cart is empty")'));
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/view_cart');
    await this.page.waitForLoadState('domcontentloaded');
  }

  getCartItem(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  async getQuantity(productName: string): Promise<number> {
    const item = this.getCartItem(productName);
    const quantityInput = item.locator('.cart_quantity input');
    const value = await quantityInput.inputValue();
    return parseInt(value, 10);
  }

  async getPrice(productName: string): Promise<string | null> {
    const item = this.getCartItem(productName);
    const price = item.locator('.cart_price p');
    return await price.textContent();
  }

  async getTotal(productName: string): Promise<string | null> {
    const item = this.getCartItem(productName);
    const total = item.locator('.cart_total p');
    return await total.textContent();
  }

  async updateQuantity(productName: string, quantity: number) {
    const item = this.getCartItem(productName);
    const quantityInput = item.locator('.cart_quantity input');
    await quantityInput.fill(quantity.toString());
  }

  async removeProduct(productName: string) {
    const item = this.getCartItem(productName);
    await item.locator('.cart_delete a').click();
  }

  async getAllProductNames(): Promise<string[]> {
    const items = await this.cartItems.all();
    const names: string[] = [];
    for (const item of items) {
      const name = await item.locator('.cart_description h4 a').textContent();
      if (name) names.push(name.trim());
    }
    return names;
  }

  async getItemCount(): Promise<number> {
    const items = await this.cartItems.all();
    return items.length;
  }

  async isEmpty(): Promise<boolean> {
    return await this.emptyCartMessage.isVisible().catch(() => false);
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}


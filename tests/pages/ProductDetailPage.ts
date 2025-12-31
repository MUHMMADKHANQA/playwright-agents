import { Page, Locator } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly writeReviewName: Locator;
  readonly writeReviewEmail: Locator;
  readonly writeReviewText: Locator;
  readonly submitReviewButton: Locator;
  readonly reviewSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p').first();
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p').filter({ hasText: /availability/i });
    this.productCondition = page.locator('.product-information p').filter({ hasText: /condition/i });
    this.productBrand = page.locator('.product-information p').filter({ hasText: /brand/i });
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button:has-text("Add to cart")');
    this.writeReviewName = page.locator('#name');
    this.writeReviewEmail = page.locator('#email');
    this.writeReviewText = page.locator('#review');
    this.submitReviewButton = page.locator('#button-review');
    this.reviewSuccessMessage = page.locator('.alert-success span');
  }

  async getProductName(): Promise<string | null> {
    return await this.productName.textContent();
  }

  async getProductPrice(): Promise<string | null> {
    return await this.productPrice.textContent();
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(quantity.toString());
  }

  async addToCart(quantity: number = 1) {
    if (quantity > 1) {
      await this.setQuantity(quantity);
    }
    await this.addToCartButton.click();
  }

  async writeReview(name: string, email: string, review: string) {
    await this.writeReviewName.fill(name);
    await this.writeReviewEmail.fill(email);
    await this.writeReviewText.fill(review);
    await this.submitReviewButton.click();
  }

  async isReviewSubmitted(): Promise<boolean> {
    return await this.reviewSuccessMessage.isVisible().catch(() => false);
  }
}


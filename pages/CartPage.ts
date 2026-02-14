import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goToCart() {
    await this.page.click('.cart-label');
  }

  async updateQuantity(quantity: number) {
    await this.page.fill('.qty-input', quantity.toString());
    await this.page.click('input[name="updatecart"]');
    
  }

  async acceptTermsAndCheckout() {
    await this.page.check('#termsofservice');
    await this.page.click('#checkout');
  }

  async validateItemPresent() {
    await expect(this.page.locator('.cart')).toBeVisible();
  }
}
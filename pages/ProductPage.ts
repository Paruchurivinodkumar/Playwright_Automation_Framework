import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async addToCart(quantity: number) {
    const qty = this.page.locator('#addtocart_EnteredQuantity');
    if (await qty.isVisible()) {
       // await this.page.locator('//label[normalize-space()="Slow"]').first().click();
      await qty.fill(quantity.toString());

    }
  await this.page.locator('//input[@class="button-1 add-to-cart-button"]').waitFor();
   await this.page.locator('//label[normalize-space()="Slow"]').first().click();
await this.page.locator('input[value="Add to cart"]').first().click();
}
}
import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    // await this.page.goto('https://demowebshop.tricentis.com/');
    await this.page.goto('/');
  }

  async searchProduct(productName: string) {
    await this.page.fill('#small-searchterms', productName);
    await this.page.click('input[value="Search"]');
  }

  async openProduct(productName: string) {
    await this.page.click(`a:has-text("${productName}")`);
  }
}
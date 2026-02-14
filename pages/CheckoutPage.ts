import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async checkoutAsGuest() {
    await this.page.click('.checkout-as-guest-button');
  }

  async fillBillingDetails() {
    await this.page.fill('#BillingNewAddress_FirstName', 'Test');
    await this.page.fill('#BillingNewAddress_LastName', 'User');
    await this.page.fill('#BillingNewAddress_Email', 'testuser@test.com');
   //  await this.page.fill('#BillingNewAddress_CountryId', 'India');
   await this.page.selectOption('#BillingNewAddress_CountryId', { label: 'India' });

     // await this.page.fill('#BillingNewAddress_StateProvinceId', 'Other (Non US)');
     await this.page.selectOption('#BillingNewAddress_StateProvinceId', { label: 'Other (Non US)' });

    await this.page.fill('#BillingNewAddress_City', 'Bangalore');
    await this.page.fill('#BillingNewAddress_Address1', 'Test Address');
    await this.page.fill('#BillingNewAddress_ZipPostalCode', '560001');
    await this.page.fill('#BillingNewAddress_PhoneNumber', '9999999999');
    await this.page.selectOption('#BillingNewAddress_CountryId', '41');
    await this.page.click('input[value="Continue"]');

    
  }

  async confirmOrder() {
// await this.page.locator('//input[@fdprocessedid="ym9b1"]').click();// shipping

// await this.page.locator('input.new-address-next-step-button[title="Continue"]').first().click();

   await this.page.locator(
  '#shipping-buttons-container input[value="Continue"]'
).click();

 await this.page.locator(
  '#shipping-method-buttons-container input[value="Continue"]'
).click();

await this.page.locator('input[name="paymentmethod"][value="Payments.CashOnDelivery"]').waitFor();
await this.page.locator('input[name="paymentmethod"][value="Payments.CashOnDelivery"]').check();

await this.page.locator(
  '#payment-method-buttons-container input[value="Continue"]'
).click();

await this.page.locator(
  '#payment-info-buttons-container input[value="Continue"]'
).click();

await this.page.locator(
  '#confirm-order-buttons-container input[value="Confirm"]'
).click();


//    await this.page.locator('//input[@value="Continue"]').first().click(); // payment
//     await this.page.locator('//input[@value="Continue"]').first().click(); // payment info
//      await this.page.locator('//input[@value="Confirm"]').first().click();
  }

  async validateOrderSuccess() {
    await expect(this.page.locator('h1')).toHaveText('Thank you');
    await expect(this.page.locator('text=Your order has been successfully processed!')).toBeVisible();
  }
}
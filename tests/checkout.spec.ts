import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { products } from '../utils/testData';

test.describe.serial('Order flow tests', () => {

test('Complete checkout flow', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await home.navigate();

//   await page.pause();
  await home.searchProduct(products.firstProduct);
  await home.openProduct(products.firstProduct);
  await product.addToCart(1);

  await home.searchProduct(products.secondProduct);
  await home.openProduct(products.secondProduct);
  await product.addToCart(2);

  await cart.goToCart();
  await cart.validateItemPresent();
  await cart.updateQuantity(3);

  await cart.acceptTermsAndCheckout();
  await checkout.checkoutAsGuest();
  await checkout.fillBillingDetails();
  await checkout.confirmOrder();
  await checkout.validateOrderSuccess();
});
});
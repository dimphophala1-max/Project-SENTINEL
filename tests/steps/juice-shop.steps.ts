import { Given, When, Then } from '../../fixtures/test-fixtures';

// Scenario 1: Homepage access

Given('the user opens the Juice Shop application', async ({ homePage }) => {
  await homePage.navigate();
});

When('the homepage loads', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
});

Then('the homepage should be displayed successfully', async ({ homePage }) => {
  await homePage.verifyHomepageLoaded();
});

// Scenario 2: Product search

Given('the user is on the Juice Shop homepage', async ({ homePage }) => {
  await homePage.navigate();
});

When('the user searches for {string}', async ({ homePage }, productName: string) => {
  await homePage.openSearch();
  await homePage.searchForProduct(productName);
});

Then('the Apple Juice product should be displayed', async ({ homePage }) => {
  await homePage.verifyAppleSearchResultIsVisible();
});

// Scenario 3: Add product to basket

When('the user adds Apple Juice to the basket', async ({ homePage }) => {
  await homePage.addAppleJuiceToBasket();
});

Then('Apple Juice should appear in the shopping basket', async ({ homePage }) => {
  await homePage.openBasket();
  await homePage.verifyAppleJuiceIsInBasket();
});

// Scenario 4: Remove product from basket

Given('the user has Apple Juice in the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
});

When('the user removes Apple Juice', async ({ homePage }) => {
  await homePage.removeAppleJuiceFromBasket();
});

Then('the shopping basket should no longer contain Apple Juice', async ({ homePage }) => {
  await homePage.verifyAppleJuiceIsRemoved();
});

// Scenario 5: Invalid login

Given('the user is on the login page', async ({ loginPage }) => {
  await loginPage.navigate();
});

When('the user enters invalid login credentials', async ({ loginPage }) => {
  await loginPage.loginWithInvalidCredentials(
    'invalid-sentinel@example.com',
    'WrongPassword123!'
  );
});

Then('an invalid email or password message should be displayed', async ({ loginPage }) => {
  await loginPage.verifyInvalidLoginError();
});

// Scenario 6: Checkout authentication

Given('an unauthenticated user has a product in the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
});

When('the user attempts to proceed to checkout', async ({ homePage }) => {
  await homePage.proceedToCheckout();
});

Then('the user should be redirected to the login page', async ({ homePage }) => {
  await homePage.verifyLoginIsRequiredForCheckout();
});
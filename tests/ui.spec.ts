import { test, expect } from '../fixtures/test-fixtures';
import { createAddress } from '../utils/api-helpers';

test('Juice Shop homepage loads successfully', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.verifyHomepageLoaded();
});

test('User can open the product search field', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.openSearch();
  await homePage.verifySearchIsVisible();
});


test('User can enter a product name in the search field', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.openSearch();
  await homePage.searchForProduct('Apple');
  await homePage.verifySearchInputContains('Apple');
});

test('User can see Apple Juice when searching for Apple', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.openSearch();
  await homePage.searchForProduct('Apple');
  await homePage.verifyAppleSearchResultIsVisible();
});


test('User can add Apple Juice to the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
  await homePage.verifyAppleJuiceIsInBasket();
});

test('User can remove Apple Juice from the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
  await homePage.removeAppleJuiceFromBasket();
  await homePage.verifyAppleJuiceIsRemoved();
});

test('User can increase Apple Juice quantity in the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
  await homePage.increaseAppleJuiceQuantity();
  await homePage.verifyAppleJuiceQuantity('2');
});

test('User can decrease Apple Juice quantity in the shopping basket', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();

  // Increase quantity to 2
  await homePage.increaseAppleJuiceQuantity();

  // Wait until the basket confirms quantity 2
  await homePage.verifyAppleJuiceQuantity('2');

  // Decrease quantity back to 1
  await homePage.decreaseAppleJuiceQuantity();

  // Verify the final quantity
  await homePage.verifyAppleJuiceQuantity('1');
});

test('Authenticated user can view saved addresses during checkout', async ({
  homePage,
  loginPage,
  authenticatedUser,
  authenticatedApi
}) => {
  // Create a saved address through the API
  await createAddress(authenticatedApi);

  // Navigate to the homepage
  await homePage.navigate();

  // Log in through the browser
  await loginPage.loginWithCredentials(
    authenticatedUser.email,
    authenticatedUser.password
  );

  // Add Apple Juice to the basket
  await homePage.addAppleJuiceToBasket();

  // Open basket
  await homePage.openBasket();

  // Confirm Apple Juice is in the basket
  await homePage.verifyAppleJuiceIsInBasket();

  // Proceed to checkout
  await homePage.page.getByRole('button', {
    name: /checkout/i
  }).click();

  // Verify address selection page
  await expect(
    homePage.page.getByRole('heading', {
      name: 'Select an address'
    })
  ).toBeVisible();

  // Verify saved address
  await expect(
    homePage.page.getByText('123 Test Street')
  ).toBeVisible();

  // Verify Add New Address button
  await expect(
    homePage.page.getByRole('button', {
      name: /add new address/i
    })
  ).toBeVisible();
});

test('Login button is disabled when email and password are empty', async ({
  loginPage
}) => {
  await loginPage.navigate();
  await loginPage.verifyLoginButtonIsDisabled();
});

test('User cannot log in with incorrect credentials', async ({ loginPage }) => {
  await loginPage.navigate();

  await loginPage.loginWithInvalidCredentials(
    'wronguser@example.com',
    'WrongPassword123!'
  );

  await loginPage.verifyInvalidLoginError();
});

test('Registered user can log in successfully', async ({
  loginPage,
  authenticatedUser
}) => {
  await loginPage.loginWithCredentials(
    authenticatedUser.email,
    authenticatedUser.password
  );

  await loginPage.verifyLoginSuccessful();
});

test('Password field masks entered characters', async ({ loginPage }) => {
  await loginPage.navigate();

  await loginPage.verifyPasswordIsMasked();
});

test('Unauthenticated user can view Apple Juice product details and reviews', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.openAppleJuiceDetails();
  await homePage.verifyAppleJuiceDetailsAreVisible();
});

test('Authenticated user can access the Write a Review section', async ({
  homePage,
  loginPage,
  authenticatedUser
}) => {
  await homePage.navigate();

  await loginPage.loginWithCredentials(
    authenticatedUser.email,
    authenticatedUser.password
  );

  await homePage.openAppleJuiceDetails();
  await homePage.verifyWriteReviewIsVisible();
});

test('Unauthenticated user must log in before checkout', async ({ homePage }) => {
  await homePage.navigate();
  await homePage.addAppleJuiceToBasket();
  await homePage.openBasket();
  await homePage.verifyAppleJuiceIsInBasket();
  await homePage.proceedToCheckout();
  await homePage.verifyLoginIsRequiredForCheckout();
});

test('Shopping basket retains products after user logs in', async ({
  homePage,
  loginPage,
  authenticatedUser
}) => {
  // Open the homepage as an unauthenticated user
  await homePage.navigate();

  // Add Apple Juice to the basket
  await homePage.addAppleJuiceToBasket();

  // Log in using a registered account
  await loginPage.loginWithCredentials(
    authenticatedUser.email,
    authenticatedUser.password
  );

  // Open the basket after login
  await homePage.openBasket();

  // Verify Apple Juice is still in the basket
  await homePage.verifyAppleJuiceIsInBasket();
});

test('Registered user can log out successfully', async ({
  homePage,
  loginPage,
  authenticatedUser
}) => {
  // Log in using a registered account
  await loginPage.loginWithCredentials(
    authenticatedUser.email,
    authenticatedUser.password
  );

  // Open the account menu
  await homePage.openAccountMenu();

  // Log out
  await homePage.logout();

  // Verify that the user is logged out
  await homePage.verifyUserIsLoggedOut();
  await homePage.verifyLoginOptionIsVisible();
});

test('User cannot proceed to checkout with an empty basket', async ({
  homePage
}) => {
  await homePage.navigate();
  await homePage.openBasket();
  await homePage.verifyEmptyBasketCheckoutIsDisabled();
});

test('User sees a message when no matching products are found', async ({
  homePage
}) => {
  await homePage.navigate();
  await homePage.openSearch();
  await homePage.searchForProduct('SentinelXYZ999');
  await homePage.verifyNoSearchResultsAreDisplayed();
});
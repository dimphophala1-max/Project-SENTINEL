import { Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

async navigate() {
  await this.page.goto('/');

  const welcomeDialog = this.page.getByRole('dialog').filter({
    has: this.page.getByRole('heading', {
      name: 'Welcome to OWASP Juice Shop!'
    })
  });

  // Wait for the welcome dialog to appear, if it does.
  try {
    await welcomeDialog.waitFor({
      state: 'visible',
      timeout: 10000
    });

    // Close the welcome dialog.
    await welcomeDialog.getByRole('button', {
      name: 'Close Welcome Banner'
    }).click();

    // Confirm that the dialog has closed.
    await expect(welcomeDialog).toBeHidden();

  } catch (error) {
    // Continue only if the welcome dialog did not appear.
    if (await welcomeDialog.isVisible()) {
      throw error;
    }
  }

  // Dismiss the cookie message if it is visible.
  const cookieMessage = this.page.getByRole('button', {
    name: 'dismiss cookie message'
  });

  if (await cookieMessage.isVisible()) {
    await cookieMessage.click();
  }
}
  async verifyHomepageLoaded() {
    await expect(this.page).toHaveTitle('OWASP Juice Shop');
  }

  async openSearch() {
    await this.page.getByRole('button', { name: 'Open search' }).click();
  }

  async verifySearchIsVisible() {
    await expect(
      this.page.locator('.search-container input[type="text"]')
    ).toBeVisible();
  }


async searchForProduct(productName: string) {
  const searchInput = this.page.locator(
    '.search-container input[type="text"]'
  );

  await searchInput.fill(productName);
  await searchInput.press('Enter');
}

async verifySearchInputContains(productName: string) {
  await expect(
    this.page.locator('.search-container input[type="text"]')
  ).toHaveValue(productName);
}



async verifyAppleSearchResultIsVisible() {
  await expect(
    this.page.locator('mat-card').filter({
      has: this.page.getByText('Apple Juice (1000ml)', {
        exact: true
      })
    })
  ).toBeVisible();
}


async addAppleJuiceToBasket() {
  const productCard = this.page.locator('mat-card').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await productCard.getByRole('button', {
    name: /add to basket/i
  }).click();

  // Wait until the application confirms that the product was added.
  await expect(
    this.page.getByText('Placed Apple Juice (1000ml) into basket.')
  ).toBeVisible();
}

async openBasket() {
  await this.page.getByRole('button', {
    name: 'Show the shopping cart'
  }).click();
}

async verifyAppleJuiceIsInBasket() {
  await expect(
    this.page.getByText('Apple Juice (1000ml)', {
      exact: true
    })
  ).toBeVisible();
}

async removeAppleJuiceFromBasket() {
  const productRow = this.page.locator('mat-row').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await productRow.locator('button:has(svg.fa-trash-alt)').click();
}

async verifyAppleJuiceIsRemoved() {
  await expect(
    this.page.locator('mat-row').filter({
      hasText: 'Apple Juice (1000ml)'
    })
  ).toHaveCount(0);
}

async increaseAppleJuiceQuantity() {
  const productRow = this.page.locator('mat-row').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await productRow.locator('button:has(svg.fa-plus-square)').click();
}

async verifyAppleJuiceQuantity(quantity: string) {
  const productRow = this.page.locator('mat-row').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await expect(
    productRow.locator('mat-cell.cdk-column-quantity span.cell-initial-font')
  ).toHaveText(quantity);
}

async decreaseAppleJuiceQuantity() {
  const productRow = this.page.locator('mat-row').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await productRow.locator('button:has(svg.fa-minus-square)').click();
}


async openAppleJuiceDetails() {
  const productCard = this.page.locator('mat-card').filter({
    hasText: 'Apple Juice (1000ml)'
  });

  await productCard.locator('img').click();
}

async verifyAppleJuiceDetailsAreVisible() {
  await expect(
    this.page.getByRole('heading', {
      name: 'Apple Juice (1000ml)'
    })
  ).toBeVisible();

  await expect(
    this.page.getByText(/reviews/i).first()
  ).toBeVisible();
}

async verifyWriteReviewIsVisible() {
  await expect(
    this.page.getByText('Write a review', {
      exact: true
    })
  ).toBeVisible();
}

async proceedToCheckout() {
  await this.page.getByRole('button', {
    name: /checkout/i
  }).click();
}

async verifyLoginIsRequiredForCheckout() {
  await expect(this.page).toHaveURL(/#\/login/);
}

async openAccountMenu() {
  await this.page.getByRole('button', {
    name: 'Account'
  }).click();
}

async logout() {
  await this.page.getByRole('menuitem', {
    name: /logout/i
  }).click();
}

async verifyUserIsLoggedOut() {
  
  await expect(this.page).toHaveURL(/#\/$/);
}

async verifyLoginOptionIsVisible() {
  await this.openAccountMenu();

  await expect(
    this.page.getByRole('menuitem', {
      name: /login/i
    })
  ).toBeVisible();
}

async verifyEmptyBasketCheckoutIsDisabled() {
  await expect(
    this.page.getByRole('heading', {
      name: /your basket/i
    })
  ).toBeVisible();

  await expect(
    this.page.getByText('Total Price: 0¤')
  ).toBeVisible();

  await expect(
    this.page.getByText('You will gain 0 Bonus Points from this order!')
  ).toBeVisible();

  await expect(
    this.page.getByRole('button', {
      name: /checkout/i
    })
  ).toBeDisabled();
}

async verifyNoSearchResultsAreDisplayed() {
  await expect(
    this.page.getByRole('img', {
      name: 'No results found'
    })
  ).toBeVisible();

  await expect(
    this.page.getByText(
      "Try adjusting your search to find what you're looking for."
    )
  ).toBeVisible();
}

}


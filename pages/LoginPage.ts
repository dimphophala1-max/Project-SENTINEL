import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('/#/login');

    const welcomeDialog = this.page.getByRole('dialog').filter({
      has: this.page.getByRole('heading', {
        name: 'Welcome to OWASP Juice Shop!'
      })
    });

    try {
      await welcomeDialog.waitFor({
        state: 'visible',
        timeout: 3000
      });

      await welcomeDialog.getByRole('button', {
        name: 'Close Welcome Banner'
      }).click();

      await expect(welcomeDialog).toBeHidden();
    } catch (error) {
      if (await welcomeDialog.isVisible()) {
        throw error;
      }
    }

    const cookieMessage = this.page.getByRole('button', {
      name: 'dismiss cookie message'
    });

    if (await cookieMessage.isVisible()) {
      await cookieMessage.click();
    }
  }

  
async login(email: string, password: string) {
  await this.page.locator('#email').fill(email);
  await this.page.locator('#password').fill(password);

  const loginResponsePromise = this.page.waitForResponse(response =>
    response.url().includes('/rest/user/login') &&
    response.request().method() === 'POST'
  );

  await this.page.locator('#loginButton').click();

  const loginResponse = await loginResponsePromise;

  expect(loginResponse.status()).toBe(200);
}

async verifyLoginSuccessful() {
  await expect(this.page).not.toHaveURL(/#\/login/);
  await expect(this.page).toHaveURL(/#\/search/);
}


  async loginWithCredentials(email: string, password: string) {
    await this.navigate();
    await this.login(email, password);
    await this.verifyLoginSuccessful();
  }

  async verifyLoginErrorIsVisible() {
  await expect(
    this.page.locator('simple-snack-bar')
  ).toBeVisible();
}

async verifyLoginButtonIsDisabled() {
  await expect(
    this.page.locator('#loginButton')
  ).toBeDisabled();
}

async loginWithInvalidCredentials(email: string, password: string) {
  await this.page.locator('#email').fill(email);
  await this.page.locator('#password').fill(password);

  await this.page.locator('#loginButton').click();
}

async verifyInvalidLoginError() {
  await expect(
    this.page.getByText('Invalid email or password.')
  ).toBeVisible();
}

async verifyPasswordIsMasked() {
  await expect(
    this.page.locator('#password')
  ).toHaveAttribute('type', 'password');
}

}


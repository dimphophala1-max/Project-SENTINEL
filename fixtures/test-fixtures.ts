import {
  test as base,
  createBdd
} from 'playwright-bdd';

import { APIRequestContext } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { registerUser, loginUser } from '../utils/api-helpers';

type TestFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  api: APIRequestContext;

  authenticatedUser: {
    email: string;
    password: string;
    userId: number;
    basketId: number;
    token: string;
  };

  authenticatedApi: APIRequestContext;
};

export const test = base.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  api: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      baseURL: process.env.BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });

    await use(api);
    await api.dispose();
  },

  authenticatedUser: async ({ api }, use) => {
    const user = await registerUser(api);
    const login = await loginUser(api, user.email, user.password);

    await use({
      email: user.email,
      password: user.password,
      userId: user.userId,
      basketId: login.basketId,
      token: login.token
    });
  },

  authenticatedApi: async ({ playwright, authenticatedUser }, use) => {
    const authenticatedApi = await playwright.request.newContext({
      baseURL: process.env.BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authenticatedUser.token}`
      }
    });

    await use(authenticatedApi);
    await authenticatedApi.dispose();
  }
});

export { expect } from '@playwright/test';

export const { Given, When, Then } = createBdd(test);

import { APIRequestContext, expect } from '@playwright/test';

export async function registerUser(api: APIRequestContext) {
  const uniqueEmail = `sentinel-${Date.now()}@example.com`;
  const password = 'SentinelTest123!';

  const response = await api.post('/api/Users/', {
    data: {
      email: uniqueEmail,
      password,
      passwordRepeat: password,
      securityQuestion: {
        id: 1,
        question: 'Your eldest siblings middle name?'
      },
      securityAnswer: 'Sentinel'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  return {
    email: uniqueEmail,
    password,
    userId: responseBody.data.id
  };
}



export async function loginUser(
  api: APIRequestContext,
  email: string,
  password: string
) {
  const response = await api.post('/rest/user/login', {
    data: {
      email,
      password
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  return {
    token: responseBody.authentication.token,
    email: responseBody.authentication.umail,
    basketId: responseBody.authentication.bid
  };
}

type AddressDetails = {
  country?: string;
  fullName?: string;
  mobileNum?: number;
  zipCode?: string;
  state?: string;
  streetAddress?: string;
  city?: string;
};

export async function createAddress(
  api: APIRequestContext,
  addressDetails: AddressDetails = {}
) {
  const response = await api.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg',
      ...addressDetails
    }
  });

  expect(response.status()).toBe(201);

  return await response.json();
}
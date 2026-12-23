
import { test, expect } from '../fixtures/test-fixtures';
import { registerUser, loginUser, createAddress } from '../utils/api-helpers';


test('Juice Shop API is accessible', async ({ api }) => {
  const response = await api.get('/');

  expect(response.status()).toBe(200);
});

test('User can be registered through the API', async ({ api }) => {
  const user = await registerUser(api);

  expect(user.email).toContain('sentinel-');
  expect(user.userId).toBeTruthy();

  console.log('Registered user:', user.email);
  console.log('User ID:', user.userId);
});



test('Registered user can log in through the API', async ({ api }) => {
  const user = await registerUser(api);

  const login = await loginUser(api, user.email, user.password);

  expect(login.token).toBeTruthy();
  expect(login.email).toBe(user.email);
  expect(login.basketId).toBeTruthy();

  console.log('Login successful:', login.email);
  console.log('Basket ID:', login.basketId);
});

test('Registered user can access their basket through the API', async ({ api }) => {
  const user = await registerUser(api);
  const login = await loginUser(api, user.email, user.password);

  const response = await api.get(`/rest/basket/${login.basketId}`, {
    headers: {
      Authorization: `Bearer ${login.token}`
    }
  });

  expect(response.status()).toBe(200);

  console.log('Authenticated basket access successful');
});

test('Authenticated API fixture can access the user basket', async ({
  authenticatedApi,
  authenticatedUser
}) => {
  const response = await authenticatedApi.get(
    `/rest/basket/${authenticatedUser.basketId}`
  );

  expect(response.status()).toBe(200);
});

test('Authenticated user can create an address through the API', async ({
  authenticatedApi
}) => {
  const address = await createAddress(authenticatedApi);

  expect(address).toBeTruthy();

  console.log('Address created successfully');
});

test('Authenticated user can retrieve addresses through the API', async ({
  authenticatedApi
}) => {
  const address = await createAddress(authenticatedApi);

  const response = await authenticatedApi.get('/api/Addresss/');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(JSON.stringify(responseBody)).toContain('Sentinel Test User');

  console.log('Address retrieval successful');
});

test('User can create an address with custom details through the API', async ({
  authenticatedApi
}) => {
  const address = await createAddress(authenticatedApi, {
    fullName: 'Sentinel Johannesburg Tester',
    city: 'Johannesburg',
    state: 'Gauteng',
    zipCode: '2000'
  });

  expect(address).toBeTruthy();

  console.log('Custom address created successfully');
});

test('API accepts an address without a full name', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.fullName).toBeNull();
});

test('API behaviour when an address has no street address', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.streetAddress).toBeNull();
});

test('API behaviour when an address has no mobile number', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.mobileNum).toBeNull();
});

test('API behaviour when an address has no country', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.country).toBeNull();
});

test('API behaviour when an address has no zip code', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.zipCode).toBeNull();
});

test('API behaviour when an address has no city', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.city).toBeNull();
});

test('API behaviour when an address has no state', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 600000000,
      zipCode: '1579',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.state).toBeNull();
});

test('API converts numeric full name to a string', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 12345,
      mobileNum: 600000000,
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.data.fullName).toBe('12345');
});


test('API rejects a mobile number containing letters', async ({
  authenticatedApi
}) => {
  const response = await authenticatedApi.post('/api/Addresss/', {
    data: {
      country: 'South Africa',
      fullName: 'Sentinel Test User',
      mobileNum: 'abcdefgh',
      zipCode: '1579',
      state: 'Gauteng',
      streetAddress: '123 Test Street',
      city: 'Johannesburg'
    }
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.message).toContain('Validation error');
  expect(responseBody.errors[0].field).toBe('mobileNum');
  expect(responseBody.errors[0].message).toContain('isInt');
});

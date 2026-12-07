// tests/api/api.spec.js : API tests using Playwright's built-in "request" tool
// NOTE: this website returns HTTP 200 for almost everything and puts the REAL
// result code inside the JSON body as "responseCode". So we check the body.
const { test, expect } = require('@playwright/test');
const { uniqueEmail, buildUser, readJson } = require('../../utils/helpers');

test.describe('Products and search API', () => {
  test('AE_API_001 GET productsList returns all products', async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);
    const body = await readJson(response);
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0]).toHaveProperty('id');
    expect(body.products[0]).toHaveProperty('name');
    expect(body.products[0]).toHaveProperty('price');
  });

  test('AE_API_002 POST to productsList is not supported', async ({ request }) => {
    const response = await request.post('/api/productsList');
    const body = await readJson(response);
    expect(body.responseCode).toBe(405);
    expect(body.message).toMatch(/not supported/i);
  });

  test('AE_API_003 POST searchProduct returns matching products', async ({ request }) => {
    const response = await request.post('/api/searchProduct', { form: { search_product: 'top' } });
    const body = await readJson(response);
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('AE_API_004 POST searchProduct without the parameter is a bad request', async ({ request }) => {
    const response = await request.post('/api/searchProduct');
    const body = await readJson(response);
    expect(body.responseCode).toBe(400);
    expect(body.message).toMatch(/missing/i);
  });
});

test.describe('Account lifecycle API', () => {
  // "serial" = run these tests in order, because each one uses the account from the earlier one
  test.describe.configure({ mode: 'serial' });
  const user = buildUser(uniqueEmail('api'));

  test('AE_API_005 POST createAccount creates a user', async ({ request }) => {
    const response = await request.post('/api/createAccount', { form: user });
    const body = await readJson(response);
    expect(body.responseCode).toBe(201);
    expect(body.message).toMatch(/created/i);
  });

  test('AE_API_006 POST verifyLogin with valid details finds the user', async ({ request }) => {
    const response = await request.post('/api/verifyLogin', {
      form: { email: user.email, password: user.password },
    });
    const body = await readJson(response);
    expect(body.responseCode).toBe(200);
    expect(body.message).toMatch(/exists/i);
  });

  test('AE_API_007 POST verifyLogin with a wrong password does not find the user', async ({ request }) => {
    const response = await request.post('/api/verifyLogin', {
      form: { email: user.email, password: 'wrong-password' },
    });
    const body = await readJson(response);
    expect(body.responseCode).toBe(404);
    expect(body.message).toMatch(/not found/i);
  });

  test('AE_API_008 DELETE deleteAccount removes the user', async ({ request }) => {
    const response = await request.delete('/api/deleteAccount', {
      form: { email: user.email, password: user.password },
    });
    const body = await readJson(response);
    expect(body.responseCode).toBe(200);
    expect(body.message).toMatch(/deleted/i);
  });
});
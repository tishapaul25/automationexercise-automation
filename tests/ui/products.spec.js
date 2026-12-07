// tests/ui/products.spec.js : UI tests for the Products page and search
const { test, expect } = require('@playwright/test');
const { ProductsPage } = require('../../pages/ProductsPage');

test.describe('Products', () => {
  test('AE_UI_006 Products page shows the product list', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await expect(productsPage.allProductsHeading).toBeVisible();
    expect(await productsPage.productCards.count()).toBeGreaterThan(0);
  });

  test('AE_UI_007 Searching a product shows matching results', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.search('top');
    await expect(productsPage.searchedHeading).toBeVisible();
    expect(await productsPage.productCards.count()).toBeGreaterThan(0);
  });

  test('AE_UI_008 Searching a product that does not exist shows no results', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.search('zzzzqqxx');
    await expect(productsPage.searchedHeading).toBeVisible();
    await expect(productsPage.productCards).toHaveCount(0);
  });
});
// pages/ProductsPage.js : Page Object for https://automationexercise.com/products
const { blockAds, dismissConsent } = require('../utils/helpers');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchedHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
  }

  async goto() {
    await blockAds(this.page);
    await this.page.goto('/products');
    await dismissConsent(this.page);
  }

  async search(text) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }
}

module.exports = { ProductsPage };
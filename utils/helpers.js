// utils/helpers.js : small reusable helpers used by many tests

// A new, unique email every time, so tests never clash with old data
function uniqueEmail(prefix = 'tisha') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`;
}

// All the details the website asks for when creating an account
function buildUser(email) {
  return {
    name: 'Test User',
    email,
    password: 'Test@12345',
    title: 'Mrs',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1998',
    firstname: 'Test',
    lastname: 'User',
    company: 'QA Practice',
    address1: '12 Test Street',
    address2: 'Suite 4',
    country: 'India',
    zipcode: '110001',
    state: 'Delhi',
    city: 'New Delhi',
    mobile_number: '9999999999',
  };
}

// Practice sites show ads that can cover buttons. We block the ad servers.
async function blockAds(page) {
  await page.route(/googlesyndication|doubleclick|googleadservices|adservice\.google|googletagmanager/, (route) => route.abort());
}

// If a cookie/consent pop-up appears, click "Consent". If not, do nothing.
async function dismissConsent(page) {
  const consent = page.locator('.fc-cta-consent');
  if (await consent.isVisible({ timeout: 2000 }).catch(() => false)) {
    await consent.click();
  }
}

// The API sometimes answers with text/html even though the body is JSON,
// so we read it as text and convert it ourselves.
async function readJson(response) {
  return JSON.parse(await response.text());
}

module.exports = { uniqueEmail, buildUser, blockAds, dismissConsent, readJson };
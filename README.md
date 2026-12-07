# AutomationExercise Automation (Playwright + JavaScript )

UI and API test automation for the practice website https://automationexercise.com.

## Tools
Playwright (JavaScript), Node.js, Page Object Model, HTML reports.

## Project structure
- `pages/` Page Objects (one file per page)
- `utils/` helper functions
- `tests/ui/` browser tests (login, signup, products)
- `tests/api/` API tests (products, search, account lifecycle)

## Setup
```bash
npm install
npx playwright install chromium
```

## Run
```bash
npm test            # all tests
npm run test:ui     # UI tests only
npm run test:api    # API tests only
npm run report      # open the HTML report
```

## Results
- API tests: 8 of 8 passing
- UI tests: X of 8 passing (replace X with your real number)

## Test coverage
| ID | Type | Scenario |
|---|---|---|
| AE_UI_001 | UI | Login with incorrect credentials shows an error |
| AE_UI_002 | UI | Login with correct credentials succeeds |
| AE_UI_003 | UI | Logout returns to the login page |
| AE_UI_004 | UI | Register a new user, then delete the account |
| AE_UI_005 | UI | Register with an existing email shows an error |
| AE_UI_006 | UI | Products page shows the product list |
| AE_UI_007 | UI | Search a product shows matching results |
| AE_UI_008 | UI | Search a non-existing product shows no results |
| AE_API_001 to 004 | API | Products list, unsupported method, search, missing parameter |
| AE_API_005 to 008 | API | Create account, verify login (valid and invalid), delete account |
![Test report](C:\Users\user\Documents\automationexercise-automation\screenshots)

## Note
The website returns HTTP 200 for most API calls and puts the real result in the JSON field `responseCode`, so the tests check that field.
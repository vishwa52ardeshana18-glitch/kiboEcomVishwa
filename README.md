# E2E Test Automation - Demo Webshop

End-to-End Playwright automation test for a demo e-commerce website. This project simulates a complete purchase flow including registration, login, search, add to cart, checkout, and order confirmation.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Page Object Model](#page-object-model)
- [Dynamic Locators](#dynamic-locators)
- [Data-Driven Testing](#data-driven-testing)
- [Gen AI Tools Used](#gen-ai-tools-used)
- [Troubleshooting](#troubleshooting)

---

## Overview

**Demo Site:** https://demowebshop.tricentis.com

This automation framework demonstrates:
- Complete E2E purchase flow automation
- Page Object Model (POM) design pattern
- Dynamic locator strategy (PageFactory-style)
- Parameterized/data-driven testing
- Custom test reporting
- Comprehensive logging

---

## Features

- **Complete Purchase Flow:** Register → Login → Search → Add to Cart → Checkout → Order Confirmation
- **Page Object Model:** Modular, maintainable page object classes
- **Dynamic Locators:** PageFactory-style element resolution
- **Data-Driven Tests:** Multiple test scenarios from external data
- **Custom Reports:** HTML and JSON test reports with statistics
- **Detailed Logging:** Step-by-step test execution logs
- **Multi-Browser Support:** Chrome, Firefox, Safari

---

## Prerequisites

| Requirement | Version | Description |
|-------------|---------|-------------|
| Node.js | 18.x+ | JavaScript runtime |
| npm | 9.x+ | Package manager |

Check versions:
```bash
node --version
npm --version
```

---

## Installation

### 1. Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd demowebshop-automation

# Or download and extract the zip file
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - Test framework
- `playwright` - Browser automation
- Other dev dependencies from package.json

### 3. Install Browser Dependencies

```bash
# Install Chromium (default)
npx playwright install chromium

# Install all browsers
npx playwright install

# Install with system dependencies
npx playwright install --with-deps
```

---

## Project Structure

```
demowebshop-automation/
├── config.js                 # Configuration (credentials, URLs, test data)
├── playwright.config.js      # Playwright configuration
├── package.json              # NPM dependencies
│
├── pages/                    # Page Object Model classes
│   ├── index.js             # Page exports
│   ├── BasePage.js          # Base class with common methods
│   ├── LoginPage.js         # Login page object
│   ├── HomePage.js          # Home page object
│   ├── SearchPage.js        # Search page object
│   ├── CartPage.js          # Cart page object
│   ├── CheckoutPage.js      # Checkout page object
│   └── RegisterPage.js      # Registration page object
│
├── tests/                    # Test files
│   ├── e2e-purchase.spec.js          # Main E2E test
│   └── parameterized-e2e.spec.js    # Parameterized tests
│
├── utils/                    # Utility classes
│   ├── Logger.js             # Logging utility
│   ├── ConfigReader.js       # Configuration reader
│   ├── DynamicLocator.js    # Dynamic locator (PageFactory-style)
│   └── CustomTestReporter.js # Custom HTML/JSON reporter
│
├── test-data/               # Test data files
│   └── testData.js          # Data-driven test data
│
├── reports/                 # Generated reports
│   ├── html-report/         # Playwright HTML report
│   ├── screenshots/         # Failure screenshots
│   ├── custom-report.html   # Custom HTML report
│   └── test-results.json    # JSON report
│
├── pdf_images/              # PDF extraction images (OCR)
├── AI-docs/                 # Gen AI tools documentation
│   ├── gen-ai-tools-usage.md
│   └── prompts-and-responses.md
└── README.md               # This file
```

---

## Configuration

### Environment Variables

Create a `.env` file or set environment variables:

```bash
# Application URL
export BASE_URL=https://demowebshop.tricentis.com

# Run mode
export HEADLESS=true
export CI=false

# Browser (chromium, firefox, webkit)
export BROWSER=chromium
```

### config.js

Edit `config.js` to modify:

```javascript
module.exports = {
    baseURL: 'https://demowebshop.tricentis.com',
    
    credentials: {
        email: 'qa.user@tricentis.com',
        password: 'YourPassword123'
    },
    
    testData: {
        searchTerm: 'computer',
        shippingMethod: 'ground',
        paymentMethod: 'cod'
    },
    
    billingDetails: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@test.com',
        phone: '555-123-4567',
        address: '123 Main Street',
        city: 'New York',
        zipCode: '10001',
        country: 'United States',
        company: 'Test Company'
    },
    
    timeouts: {
        action: 30000,
        pageLoad: 60000
    }
};
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Test File

```bash
npx playwright test tests/e2e-purchase.spec.js
```

### Run Parameterized Tests

```bash
npx playwright test tests/parameterized-e2e.spec.js
```

### Run with Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run in Headless/Headed Mode

```bash
# Headless (default)
npm test

# Headed mode (see browser)
HEADLESS=false npm test
```

### Run with Debug

```bash
# Debug mode
npx playwright test --debug

# With UI
npx playwright test --ui
```

### Run Specific Test by Name

```bash
npx playwright test -g "E2E Purchase with Desktop Computer"
```

### Run Tests in Parallel

```bash
# By default, tests run in parallel
npx playwright test

# Run sequentially (if having issues)
npx playwright test --workers=1
```

### Generate Trace for Debugging

```bash
TRACE=on-first-retry npm test
```

---

## Test Reports

### View HTML Report

After test run, open:
```bash
# Playwright HTML report
open reports/html-report/index.html

# Custom styled report
open reports/custom-report.html
```

### Report Files Generated

| File | Description |
|------|-------------|
| `reports/html-report/index.html` | Playwright HTML report |
| `reports/custom-report.html` | Custom styled HTML report |
| `reports/test-results.json` | JSON report with full details |
| `reports/screenshots/*.png` | Screenshots on failure |
| `reports/*.zip` | Playwright trace files |

### Custom Report Features

- Test summary statistics
- Pass rate calculation
- Duration tracking
- Error details
- Test annotations
- Styled pass/fail indicators

---

## Page Object Model

### BasePage

Common methods available to all page objects:

```javascript
async goto(path)
async click(selector)
async fill(selector, value)
async getText(selector)
async isVisible(selector)
async waitForSelector(selector)
async selectOption(selector, value)
```

### Example Page Object

```javascript
class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.selectors = {
            emailInput: '#Email',
            passwordInput: '#Password',
            loginButton: 'input[type="submit"]',
            logoutLink: '.ico-logout'
        };
    }

    async login(email, password) {
        await this.fill(this.selectors.emailInput, email);
        await this.fill(this.selectors.passwordInput, password);
        await this.click(this.selectors.loginButton);
    }

    async isLoginSuccessful() {
        return await this.isVisible(this.selectors.logoutLink);
    }
}
```

---

## Dynamic Locators

### Using DynamicLocator Utility

The `DynamicLocator` class provides PageFactory-style element resolution:

```javascript
const DynamicLocator = require('./utils/DynamicLocator');
const dl = new DynamicLocator(page);
dl.setLogger(logger);

// Create locators
const emailLocator = dl.createById('Email');
const submitButton = dl.createByValue('Log in');
const productLink = dl.createByText('Product Name');

// Use locators
await dl.click(emailLocator);
await dl.fill(submitButton, 'test@example.com');
const text = await dl.getText(productLink);

// Parameterized locator
const productById = dl.createParameterizedLocator('#product-{id}', { id: '123' });
await dl.click(productById);

// Chain locators
const childLocator = dl.createChainLocator(parentLocator, '.child-class');
```

### Locator Strategies

| Method | Selector |
|--------|----------|
| `createById('name')` | `[id*="name"]` |
| `createByName('name')` | `[name="name"]` |
| `createByText('text')` | `text=text` |
| `createByPlaceholder('text')` | `[placeholder="text"]` |
| `createByValue('value')` | `[value="value"]` |
| `createByXPath('//path')` | XPath expression |
| `createByCss('.class')` | CSS selector |
| `createByClass('name')` | `.name` |

---

## Data-Driven Testing

### Test Data File (test-data/testData.js)

```javascript
const testData = [
    {
        id: 'TC_001',
        name: 'E2E Purchase with Desktop Computer',
        searchTerm: 'computer',
        shippingMethod: 'ground',
        paymentMethod: 'cod',
        billingDetails: { ... }
    },
    {
        id: 'TC_002',
        name: 'E2E Purchase with Laptop',
        searchTerm: 'laptop',
        shippingMethod: 'next day',
        paymentMethod: 'credit card',
        billingDetails: { ... }
    }
];
```

### Parameterized Test

```javascript
for (const testCase of testData) {
    test(`[${testCase.id}] ${testCase.name}`, async ({ page }) => {
        // Use testCase.searchTerm, testCase.paymentMethod, etc.
    });
}
```

---

## Gen AI Tools Used

This project utilized Generative AI tools for development:

| Tool | Purpose |
|------|---------|
| Claude | Code generation, debugging, architecture design |
| ChatGPT | Code review, alternative approaches |
| GitHub Copilot | Inline code completion, suggestions |

See [AI-docs/](AI-docs/) for detailed documentation.

---

## Troubleshooting

### Issue: Tests Failing Due to Credentials

**Problem:** Login credentials from PDF don't work.

**Solution:** The test automatically registers a new user before login. No action needed.

### Issue: Add to Cart Button Not Found

**Problem:** "Add to cart" button click fails.

**Solution:** Navigate to product page first, then click add to cart (direct add from search doesn't work on this site).

### Issue: Continue Button Not Clicked

**Problem:** Checkout Continue button fails.

**Solution:** Use `input[value="Continue"]` instead of `button:has-text("Continue")` since these are `<input>` elements.

### Issue: Timeout Errors

**Problem:** Tests timeout during navigation or actions.

**Solution:** 
```bash
# Increase timeout
npx playwright test --timeout=300000
```

### Issue: Browser Not Installed

**Problem:** Browser executable not found.

**Solution:**
```bash
npx playwright install chromium
```

### Issue: Selectors Not Found

**Problem:** Elements can't be located.

**Solution:** 
- Use dynamic locators with partial ID matching: `[id*="partial"]`
- Check if element is inside iframe
- Verify element is not dynamically loaded

---

## CI/CD Integration

### GitHub Actions

```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install chromium
      - run: npm test
```

---

## License

MIT License - See LICENSE file for details.

---

## Author

QA Automation Assessment Submission

Built with Playwright | Page Object Model | Dynamic Locators | Data-Driven Testing

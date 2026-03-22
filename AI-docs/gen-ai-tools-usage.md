# Gen AI Tools Used in This Project

## Overview

This document outlines the Generative AI tools and services used during the development of this E2E test automation framework for the QA Assessment.

---

## AI Tools & Platforms Used

### 1. Claude (Anthropic)

**Usage Context:** Primary AI assistant for code generation and problem-solving

**Prompts Used:**

#### Prompt 1: Initial Project Structure
```
Create a Playwright E2E test automation project for a demo e-commerce website.
Use Page Object Model pattern.
Include:
- BasePage class with common methods
- LoginPage, HomePage, SearchPage, CartPage, CheckoutPage
- Config file for credentials and URLs
- Logger utility for test logging
```

#### Prompt 2: Debugging Checkout Flow
```
The checkout page Continue button is not being clicked. The HTML shows:
<input type="button" value="Continue">

Why is `button:has-text("Continue")` failing? What selector should I use?
```

#### Prompt 3: Creating Dynamic Locator Utility
```
Create a DynamicLocator class for Playwright that implements PageFactory-style
dynamic element resolution. Should support:
- By ID, name, text, placeholder, value, XPath, CSS, class
- Chained locators
- Parameterized locators
- Built-in wait and retry logic
```

#### Prompt 4: Test Reporter
```
Create a custom Playwright reporter that generates:
- HTML report with styled test results
- JSON report with test metadata
- Summary statistics (pass rate, duration, etc.)
```

### 2. ChatGPT (OpenAI)

**Usage Context:** Code review and alternative approaches

**Prompts Used:**

#### Prompt 1: Improving Selectors
```
What is the best way to handle dynamic IDs in Playwright?
The website uses IDs like `BillingNewAddress_FirstName` with changing prefixes.
```

#### Prompt 2: Data-Driven Testing
```
How to implement data-driven testing in Playwright?
Show me examples with test data files and parameterized tests.
```

### 3. GitHub Copilot

**Usage Context:** Inline code completion and suggestions

**How Used:**
- Auto-completion for page object methods
- Suggesting CSS/XPath selectors based on context
- Generating test assertions
- Completing repetitive code patterns

---

## Iteration History

### Iteration 1: Initial Setup
- Created basic project structure
- Implemented simple page objects
- **Issue:** Hardcoded selectors caused brittleness

### Iteration 2: POM Enhancement
- Moved to centralized selector objects
- Added logger utility
- **Issue:** Credentials from PDF didn't work

### Iteration 3: Dynamic Locators
- Created DynamicLocator utility with PageFactory pattern
- Added parameterized locator support
- Improved retry logic

### Iteration 4: Data-Driven Tests
- Added test data file with multiple test cases
- Created parameterized test runner
- Added data-driven search tests

### Iteration 5: Reporting
- Configured Playwright HTML reports
- Created custom test reporter with detailed statistics
- Added screenshot and video capture on failure

---

## Best Practices Learned

1. **Selector Strategy:** Use `[id*="partial"]` for dynamic IDs instead of exact matches
2. **Wait Strategy:** Always wait for `networkidle` on page navigation
3. **Error Handling:** Implement retry logic for flaky elements
4. **Page Objects:** Keep locators in dedicated selector objects for easy maintenance
5. **Test Data:** Externalize test data to separate files for reusability

---

## Configuration & Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | Application URL | https://demowebshop.tricentis.com |
| `HEADLESS` | Run tests in headless mode | true |
| `CI` | Running in CI environment | false |
| `WEB_SERVER` | Command to start local server | - |

---

## Files Generated with AI Assistance

| File | AI Tool | Purpose |
|------|---------|---------|
| `utils/DynamicLocator.js` | Claude | PageFactory-style locators |
| `utils/CustomTestReporter.js` | Claude | Custom HTML/JSON reports |
| `pages/*.js` | Copilot + Claude | Page object models |
| `tests/*.spec.js` | Claude | Test scenarios |
| `test-data/testData.js` | ChatGPT | Data-driven test data |

---

## Notes

- All generated code was reviewed and modified as needed
- AI suggestions were adapted to fit the specific website structure
- Complex selectors were tested manually after AI generation
- PDF credentials were not usable; implemented registration flow as workaround

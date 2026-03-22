# AI Prompts & Responses

This document captures key prompts and responses that shaped the implementation.

---

## Prompt 1: Creating Dynamic Locator Utility

**Prompt:**
```
Create a DynamicLocator class for Playwright that implements PageFactory-style
dynamic element resolution. Should support:
- By ID, name, text, placeholder, value, XPath, CSS, class
- Chained locators
- Parameterized locators
- Built-in wait and retry logic
```

**Key Response Concepts:**
- Created factory methods for different locator strategies
- Implemented chain and nth locators for complex scenarios
- Added retry mechanism with configurable attempts
- Included logging integration for debugging

---

## Prompt 2: Debugging Button Click Issues

**Prompt:**
```
The checkout page Continue button is not being clicked. The HTML shows:
<input type="button" value="Continue">

Why is `button:has-text("Continue")` failing? What selector should I use?
```

**Key Response Concepts:**
- `<input type="button">` is NOT a `<button>` element
- Playwright `button:` selector only matches `<button>` elements
- Solution: Use `input[value="Continue"]` or CSS attribute selector
- Also works: `input[type="button"][value="Continue"]`

---

## Prompt 3: Handling Dynamic IDs

**Prompt:**
```
What is the best way to handle dynamic IDs in Playwright?
The website uses IDs like `BillingNewAddress_FirstName` with changing prefixes.
```

**Key Response Concepts:**
- Use partial ID matching: `[id*="FirstName"]`
- Use `ends-with` XPath: `//input[ends-with(@id, 'FirstName')]`
- Use `starts-with` XPath: `//input[starts-with(@id, 'Billing')]`
- Consider data-testid attributes if available

---

## Prompt 4: Data-Driven Testing Implementation

**Prompt:**
```
How to implement data-driven testing in Playwright?
Show me examples with test data files and parameterized tests.
```

**Key Response Concepts:**
- Export test data from JSON or JS files
- Use `for...of` loop with `test.describe` for parameterized tests
- Each test gets its own data set
- Add test annotations for documentation

---

## Prompt 5: Creating Custom Test Reporter

**Prompt:**
```
Create a custom Playwright reporter that generates:
- HTML report with styled test results
- JSON report with test metadata
- Summary statistics (pass rate, duration, etc.)
```

**Key Response Concepts:**
- Implement reporter hooks: `onBegin`, `onTestBegin`, `onTestEnd`, `onEnd`
- Use fs module to write HTML files
- Generate summary statistics from result.stats
- Include CSS for styled output

---

## Prompt 6: Page Object Model Best Practices

**Prompt:**
```
What are the best practices for Page Object Model in Playwright?
```

**Key Response Concepts:**
- Centralize selectors in a selectors object
- Methods should be named after user actions (clickLogin, enterSearch)
- Each page = one class
- Use inheritance for common functionality (BasePage)
- Return promises/await properly

---

## Prompt 7: Handling Asynchronous Operations

**Prompt:**
```
How to handle waits and async operations in Playwright tests?
```

**Key Response Concepts:**
- `waitForSelector` for elements
- `waitForNavigation` for page changes
- `waitForLoadState('networkidle')` for full page load
- Avoid `page.waitForTimeout` when possible
- Use `expect().toBeVisible()` which has built-in wait

---

## Prompt 8: Improving Test Reliability

**Prompt:**
```
How to make Playwright tests more reliable and less flaky?
```

**Key Response Concepts:**
- Use unique, stable selectors (data-testid, aria labels)
- Implement smart waits instead of fixed timeouts
- Add retry logic for transient failures
- Take screenshots on failure for debugging
- Use trace files for deep debugging
- Run tests serially in CI environment

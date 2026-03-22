const { test as base } = require('@playwright/test');
const Logger = require('../utils/Logger');
const ConfigReader = require('../utils/ConfigReader');
const { LoginPage, HomePage, SearchPage, CartPage, CheckoutPage, RegisterPage } = require('../pages');

const logger = new Logger('Fixtures');

function generateUniqueEmail() {
    return `qa.test.${Date.now()}.${Math.random().toString(36).substr(2, 9)}@test.com`;
}

const testFixtures = base.extend({
    testCredentials: async ({}, use) => {
        const credentials = {
            email: generateUniqueEmail(),
            password: 'TestPass123!'
        };
        await use(credentials);
    },

    pages: async ({ page }, use) => {
        const pages = {
            login: new LoginPage(page),
            home: new HomePage(page),
            search: new SearchPage(page),
            cart: new CartPage(page),
            checkout: new CheckoutPage(page),
            register: new RegisterPage(page)
        };
        await use(pages);
    },

    config: async ({}, use) => {
        const configData = {
            billingDetails: ConfigReader.getBillingDetails(),
            testData: ConfigReader.getTestData()
        };
        await use(configData);
    },

    logger: async ({}, use) => {
        await use(logger);
    }
});

module.exports = testFixtures;

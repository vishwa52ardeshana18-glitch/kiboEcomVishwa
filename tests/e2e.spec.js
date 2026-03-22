const { test: base, expect } = require('@playwright/test');
const Logger = require('../utils/Logger');
const ConfigReader = require('../utils/ConfigReader');
const { LoginPage, HomePage, SearchPage, CartPage, CheckoutPage, RegisterPage } = require('../pages');
const { testData, productSearchTerms } = require('../test-data/testData');

const logger = new Logger('E2ETest');

function generateUniqueEmail() {
    return `qa.test.${Date.now()}.${Math.random().toString(36).substr(2, 9)}@test.com`;
}

const test = base.extend({
    testCredentials: async ({}, use) => {
        await use({ email: generateUniqueEmail(), password: 'TestPass123!' });
    },
    pages: async ({ page }, use) => {
        await use({
            login: new LoginPage(page),
            home: new HomePage(page),
            search: new SearchPage(page),
            cart: new CartPage(page),
            checkout: new CheckoutPage(page),
            register: new RegisterPage(page)
        });
    }
});

for (const testCase of testData) {
    test.describe(`E2E Tests - ${testCase.name}`, () => {
        let addedProductName;

        test.beforeEach(async ({ pages }) => {
            await pages.home.navigate();
        });

        test(`[${testCase.id}] ${testCase.name}`, async ({ page, testCredentials, pages, config: { billingDetails } }) => {
            logger.step(`Starting: ${testCase.id}`);

            await test.step('1. Register & Login', async () => {
                await pages.home.goToLogin();
                await pages.register.navigate();
                
                const userData = { ...testCase.billingDetails, gender: 'male', password: testCredentials.password };
                const registered = await pages.register.register(userData);
                testCredentials.email = registered.email;
                
                await pages.login.navigate();
                await pages.login.login(testCredentials.email, testCredentials.password);
                expect(await pages.login.isLoginSuccessful(), 'Login should succeed').toBeTruthy();
            });

            await test.step('2. Search & Add to Cart', async () => {
                await pages.home.navigate();
                await pages.home.searchProduct(testCase.searchTerm);
                
                const count = await pages.search.getProductCount();
                expect(count, `Found products for "${testCase.searchTerm}"`).toBeGreaterThan(0);
                
                addedProductName = await pages.search.addFirstProductToCart();
                expect(addedProductName).toBeTruthy();
                
                await pages.search.goToCart();
                
                const productNames = await pages.cart.getCartProductNames();
                const isInCart = productNames.some(n => n.includes(addedProductName));
                expect(isInCart, `Cart contains "${addedProductName}"`).toBeTruthy();
            });

            await test.step('3. Checkout & Confirm Order', async () => {
                await pages.cart.proceedToCheckout();
                await pages.checkout.fillBillingAddress(testCase.billingDetails);
                await pages.checkout.fillShippingAddress(testCase.billingDetails);
                await pages.checkout.selectShippingMethod(testCase.shippingMethod);
                await pages.checkout.selectPaymentMethod(testCase.paymentMethod);
                await pages.checkout.confirmPaymentInfo();
                await pages.checkout.confirmOrder();
                
                expect(await pages.checkout.isOrderConfirmed(), 'Order should be confirmed').toBeTruthy();
                
                const order = await pages.checkout.getOrderSuccessMessage();
                expect(order.title, 'Order confirmation displayed').toContain('successfully processed');
                
                const orderNum = await pages.checkout.getOrderNumber();
                expect(orderNum).not.toBe('N/A');
                logger.success(`Order #${orderNum} confirmed`);
            });

            await test.step('4. Logout', async () => {
                await pages.login.logout();
                expect(!(await pages.login.isLoginSuccessful()), 'User logged out').toBeTruthy();
            });
        });
    });
}

test.describe('Data-Driven Search Tests', () => {
    for (const search of productSearchTerms) {
        test(`Search: ${search.term}`, async ({ page }) => {
            const home = new HomePage(page);
            const searchPage = new SearchPage(page);
            
            await home.navigate();
            await home.searchProduct(search.term);
            
            const count = await searchPage.getProductCount();
            expect(count, `Found ${search.expectedMinResults}+ products for "${search.term}"`)
                .toBeGreaterThanOrEqual(search.expectedMinResults);
        });
    }
});

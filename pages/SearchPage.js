const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');
const timingConfig = require('../config/timing.config');

class SearchPage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('SearchPage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.selectors = {
            productItems: '.product-item',
            productTitles: '.product-title a',
            addToCartButton: '[id^="add-to-cart-button"]',
            successMessage: '.bar-notification.success',
            cartLink: '.header-links a[href="/cart"]',
            cartQuantity: '.cart-qty'
        };

        this.locators = {
            products: () => this.dl.createByClass('product-item'),
            productTitle: () => this.dl.createByCss('.product-title a'),
            addToCart: (id) => this.dl.createById(`add-to-cart-button-${id}`),
            addToCartAny: () => this.dl.createByXPath('//input[starts-with(@id, "add-to-cart-button")]'),
            success: () => this.dl.createByCss('.bar-notification.success'),
            cart: () => this.dl.createByXPath('//a[contains(@href, "/cart")]'),
            cartQty: () => this.dl.createByCss('.cart-qty'),
            productLink: (index) => this.dl.createNthLocator(this.locators.productTitle(), index)
        };
    }

    async getProductCount() {
        return await this.dl.count(this.locators.products());
    }

    async getFirstProductTitle() {
        const locator = this.locators.productTitle();
        await this.dl.waitFor(locator, { state: 'visible' });
        return await this.dl.getText(locator);
    }

    async getAllProductTitles() {
        return await this.dl.getAllTexts(this.locators.productTitle());
    }

    async addFirstProductToCart() {
        this.logger.step('Adding first product to cart');
        
        const count = await this.getProductCount();
        if (count === 0) throw new Error('No products found');
        
        const title = await this.getFirstProductTitle();
        this.logger.info(`Adding: ${title}`);
        
        await this.dl.click(this.locators.productLink(0));
        await this.waitForPageReady();
        
        await this.dl.waitFor(this.locators.addToCartAny(), { state: 'visible' });
        await this.dl.click(this.locators.addToCartAny());
        
        await this.wait(timingConfig.timeouts.medium);
        this.logger.success(`Added: ${title}`);
        return title;
    }

    async getSuccessMessage() {
        try {
            const locator = this.locators.success();
            await this.dl.waitFor(locator, { state: 'visible', timeout: timingConfig.timeouts.short * 5 });
            return await this.dl.getText(locator);
        } catch {
            return null;
        }
    }

    async goToCart() {
        await this.dl.click(this.locators.cart());
        await this.waitForPageReady();
    }

    async isOnSearchResults() {
        return await this.dl.isVisible(this.locators.products());
    }
}

module.exports = SearchPage;

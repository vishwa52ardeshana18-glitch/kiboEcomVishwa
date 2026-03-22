const { Page } = require('@playwright/test');
const Logger = require('../utils/Logger');
const DynamicLocator = require('../utils/DynamicLocator');
const WaitUtils = require('../utils/WaitUtils');
const ElementUtils = require('../utils/ElementUtils');

class BasePage {
    constructor(page) {
        this.page = page;
        this.logger = new Logger(this.constructor.name);
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        this.wait = new WaitUtils(page);
        this.element = new ElementUtils(page);
    }

    async goto(path = '') {
        const url = path ? `${process.env.BASE_URL || 'https://demowebshop.tricentis.com'}${path}` : process.env.BASE_URL || 'https://demowebshop.tricentis.com';
        this.logger.info(`Navigating to: ${url}`);
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    async click(selector, options = {}) {
        this.logger.debug(`Clicking: ${selector}`);
        await this.element.click(selector, options);
    }

    async fill(selector, value, options = {}) {
        this.logger.debug(`Filling: ${selector} with value: ${value}`);
        await this.element.fill(selector, value, options);
    }

    async getText(selector, options = {}) {
        return await this.element.getText(selector, options);
    }

    async isVisible(selector, options = {}) {
        return await this.element.isVisible(selector, options);
    }

    async waitForSelector(selector, options = {}) {
        await this.wait.forSelector(selector, options);
    }

    async getAttribute(selector, attribute) {
        return await this.element.getAttribute(selector, attribute);
    }

    async selectOption(selector, value, options = {}) {
        this.logger.debug(`Selecting option: ${value} in ${selector}`);
        await this.element.selectOption(selector, value, options);
    }

    async fillForm(formData, selectorMap) {
        return await this.element.fillForm(formData, selectorMap);
    }

    getDynamicLocator(fieldName) {
        const locatorStrategies = {
            email: () => this.dl.createById('Email'),
            password: () => this.dl.createById('Password'),
            firstName: () => this.dl.createById('FirstName'),
            lastName: () => this.dl.createById('LastName'),
            searchBox: () => this.dl.createById('small-searchterms'),
            company: () => this.dl.createById('Company'),
            address: () => this.dl.createById('Address1'),
            city: () => this.dl.createById('City'),
            zipCode: () => this.dl.createById('ZipPostalCode'),
            phone: () => this.dl.createById('Phone'),
            country: () => this.dl.createById('Country'),
        };
        return locatorStrategies[fieldName] ? locatorStrategies[fieldName]() : null;
    }

    async waitForNavigation(action, options = {}) {
        await this.wait.forNavigation(options);
        if (action) await action();
    }

    async retry(fn, maxAttempts = 3, delay = 1000) {
        await this.wait.retry(fn, maxAttempts, delay);
    }

    async scrollToElement(selector) {
        await this.element.scrollIntoView(selector);
    }

    async getUrl() {
        return this.page.url();
    }

    async getTitle() {
        return this.page.title();
    }

    async pressKey(selector, key) {
        await this.element.press(selector, key);
    }

    async hover(selector) {
        await this.element.hover(selector);
    }

    async doubleClick(selector) {
        await this.element.click(selector);
        await this.element.click(selector);
    }

    async takeScreenshot(name = 'screenshot') {
        const path = `reports/screenshots/${name}-${Date.now()}.png`;
        await this.page.screenshot({ path, fullPage: true });
        this.logger.info(`Screenshot saved: ${path}`);
        return path;
    }

    async waitForPageReady() {
        await this.wait.forPageReady();
    }

    async wait(ms) {
        await this.wait.wait(ms);
    }
}

module.exports = BasePage;

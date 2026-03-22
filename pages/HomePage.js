const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');

class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('HomePage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.selectors = {
            searchBox: '#small-searchterms',
            searchButton: 'input[value="Search"]',
            loginLink: '.ico-login',
            logoutLink: 'a.ico-logout',
            cartLink: '.cart-qty',
            userMenu: '.header-links .account'
        };

        this.locators = {
            searchBox: () => this.dl.createById('small-searchterms'),
            searchButton: () => this.dl.createByValue('Search'),
            login: () => this.dl.createByCss('.ico-login'),
            logout: () => this.dl.createByCss('.ico-logout'),
            cart: () => this.dl.createByCss('.cart-qty'),
            userAccount: () => this.dl.createByCss('.header-links .account')
        };
    }

    async navigate() {
        await this.goto('/');
    }

    async searchProduct(searchTerm) {
        this.logger.step(`Searching for: ${searchTerm}`);
        
        const searchBoxLocator = this.locators.searchBox();
        const searchBtnLocator = this.locators.searchButton();
        
        this.logger.info('Entering search term');
        await this.dl.fill(searchBoxLocator, searchTerm);
        
        this.logger.info('Clicking search button');
        await this.dl.click(searchBtnLocator);
        
        await this.page.waitForLoadState('networkidle');
    }

    async searchProductWithRetry(searchTerm, maxRetries = 3) {
        return await this.retry(async () => {
            await this.searchProduct(searchTerm);
            await this.page.waitForSelector('.product-item', { timeout: 10000 });
        }, maxRetries, 2000);
    }

    async goToLogin() {
        this.logger.info('Navigating to login page');
        const loginLocator = this.locators.login();
        await this.dl.click(loginLocator);
    }

    async goToLogout() {
        this.logger.info('Clicking logout link');
        const logoutLocator = this.locators.logout();
        await this.dl.click(logoutLocator);
    }

    async getLoggedInUser() {
        const userLocator = this.locators.userAccount();
        return await this.dl.getText(userLocator);
    }

    async getCartQuantity() {
        const cartLocator = this.locators.cart();
        const cartText = await this.dl.getText(cartLocator);
        const match = cartText.match(/\((\d+)\)/);
        return match ? parseInt(match[1]) : 0;
    }

    async isUserLoggedIn() {
        const logoutLocator = this.locators.logout();
        return await this.dl.isVisible(logoutLocator);
    }

    async waitForPageReady() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    async getHeaderLinks() {
        const links = await this.page.$$eval('.header-links a', els => 
            els.map(el => ({ text: el.textContent, href: el.href }))
        );
        return links;
    }

    async getCategoryLinks() {
        const links = await this.page.$$eval('.category-menu a, .top-menu a', els =>
            els.map(el => ({ text: el.textContent.trim(), href: el.href }))
        );
        return links;
    }
}

module.exports = HomePage;

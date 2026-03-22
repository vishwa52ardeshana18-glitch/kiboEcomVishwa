const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('LoginPage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.selectors = {
            emailInput: '#Email',
            passwordInput: '#Password',
            loginButton: 'input[value="Log in"]',
            errorMessage: '.validation-summary-errors',
            logoutLink: 'a[href="/logout"]',
            welcomeMessage: '.account'
        };

        this.locators = {
            email: () => this.dl.createById('Email'),
            password: () => this.dl.createById('Password'),
            loginButton: () => this.dl.createByValue('Log in'),
            logout: () => this.dl.createByXPath('//a[contains(@href, "/logout")]'),
            welcome: () => this.dl.createByClass('account'),
            errorSummary: () => this.dl.createByCss('.validation-summary-errors')
        };
    }

    async navigate() {
        await this.goto('/login');
    }

    async login(email, password) {
        this.logger.step('Logging in');
        
        const emailLocator = this.locators.email();
        const passwordLocator = this.locators.password();
        const loginBtnLocator = this.locators.loginButton();
        
        this.logger.info(`Entering email: ${email}`);
        await this.dl.fill(emailLocator, email);
        
        this.logger.info(`Entering password: ${'*'.repeat(password.length)}`);
        await this.dl.fill(passwordLocator, password);
        
        this.logger.info('Clicking login button');
        await this.dl.click(loginBtnLocator);
        
        await this.page.waitForLoadState('networkidle');
    }

    async isLoginSuccessful() {
        const logoutLocator = this.locators.logout();
        return await this.dl.isVisible(logoutLocator);
    }

    async getWelcomeMessage() {
        const welcomeLocator = this.locators.welcome();
        return await this.dl.getText(welcomeLocator);
    }

    async getErrorMessage() {
        const errorLocator = this.locators.errorSummary();
        const isVisible = await this.dl.isVisible(errorLocator);
        if (isVisible) {
            return await this.dl.getText(errorLocator);
        }
        return null;
    }

    async logout() {
        this.logger.step('Logging out');
        const logoutLocator = this.locators.logout();
        await this.dl.click(logoutLocator);
        await this.page.waitForLoadState('networkidle');
    }

    async loginWithDynamicLocator(email, password) {
        this.logger.step('Logging in with dynamic locators');
        
        const emailField = this.dl.createById('Email');
        const passwordField = this.dl.createById('Password');
        const submitBtn = this.dl.createByXPath('//input[@type="submit" and @value="Log in"]');
        
        await this.dl.fill(emailField, email);
        await this.dl.fill(passwordField, password);
        await this.dl.click(submitBtn);
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = LoginPage;

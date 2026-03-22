const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');

class RegisterPage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('RegisterPage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.locators = {
            genderMale: () => this.dl.createById('gender-male'),
            genderFemale: () => this.dl.createById('gender-female'),
            firstName: () => this.dl.createById('FirstName'),
            lastName: () => this.dl.createById('LastName'),
            email: () => this.dl.createById('Email'),
            password: () => this.dl.createById('Password'),
            confirmPassword: () => this.dl.createById('ConfirmPassword'),
            registerButton: () => this.dl.createById('register-button'),
            registerLink: () => this.dl.createByCss('.ico-register'),
            result: () => this.dl.createByCss('.result')
        };
    }

    async navigate() {
        await this.goto('/register');
    }

    async register(userData) {
        this.logger.step('Registering new user');
        const email = userData.email.replace('@', `+${Date.now()}@`);
        
        const genderLocator = userData.gender === 'male' ? this.locators.genderMale() : this.locators.genderFemale();
        await this.dl.check(genderLocator);

        const formFields = [
            { locator: this.locators.firstName(), value: userData.firstName },
            { locator: this.locators.lastName(), value: userData.lastName },
            { locator: this.locators.email(), value: email },
            { locator: this.locators.password(), value: userData.password },
            { locator: this.locators.confirmPassword(), value: userData.password }
        ];

        for (const field of formFields) {
            await this.dl.fill(field.locator, field.value);
        }

        await this.dl.click(this.locators.registerButton());
        await this.waitForPageReady();
        
        return { email, ...userData };
    }

    async isRegistrationSuccessful() {
        return await this.dl.isVisible(this.locators.result());
    }
}

module.exports = RegisterPage;

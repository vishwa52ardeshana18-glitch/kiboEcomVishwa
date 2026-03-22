const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');
const timingConfig = require('../config/timing.config');

class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('CheckoutPage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.locators = {
            billingFirstName: () => this.dl.createById('FirstName'),
            billingLastName: () => this.dl.createById('LastName'),
            billingEmail: () => this.dl.createById('Email'),
            billingPhone: () => this.dl.createById('Phone'),
            billingAddress: () => this.dl.createById('Address1'),
            billingCity: () => this.dl.createById('City'),
            billingZip: () => this.dl.createById('ZipPostalCode'),
            billingCountry: () => this.dl.createById('Country'),
            billingContinue: () => this.dl.createByCss('#billing-buttons-container input'),
            shippingContinue: () => this.dl.createByCss('#shipping-buttons-container input'),
            shippingGround: () => this.dl.createById('shippingoption_0'),
            shippingNextDay: () => this.dl.createById('shippingoption_1'),
            shippingMethodContinue: () => this.dl.createByCss('#shipping-method-buttons-container input'),
            paymentCOD: () => this.dl.createById('paymentmethod_0'),
            paymentCard: () => this.dl.createById('paymentmethod_1'),
            paymentContinue: () => this.dl.createByCss('#payment-method-buttons-container input'),
            paymentInfoContinue: () => this.dl.createByCss('#payment-info-buttons-container input'),
            confirm: () => this.dl.createByXPath('//input[contains(@value, "Confirm")]'),
            orderSuccess: () => this.dl.createByCss('.section.order-completed .title'),
            orderDetails: () => this.dl.createByCss('.section.order-completed .details')
        };
    }

    async fillBillingAddress(details) {
        this.logger.step('Filling billing address');
        await this.dl.waitFor(this.locators.billingFirstName(), { state: 'visible', timeout: timingConfig.timeouts.default });

        const fields = [
            { locator: this.locators.billingFirstName(), value: details.firstName },
            { locator: this.locators.billingLastName(), value: details.lastName },
            { locator: this.locators.billingEmail(), value: details.email },
            { locator: this.locators.billingPhone(), value: details.phone },
            { locator: this.locators.billingAddress(), value: details.address },
            { locator: this.locators.billingCity(), value: details.city },
            { locator: this.locators.billingZip(), value: details.zipCode }
        ];

        for (const field of fields) {
            await this.dl.fill(field.locator, field.value);
        }

        await this.dl.selectOption(this.locators.billingCountry(), { label: details.country });
        await this.dl.click(this.locators.billingContinue());
        await this.waitForPageReady();
    }

    async fillShippingAddress(details) {
        this.logger.step('Filling shipping address');
        await this.wait(timingConfig.timeouts.short * 2);
        await this.dl.click(this.locators.shippingContinue());
        await this.waitForPageReady();
    }

    async selectShippingMethod(method) {
        this.logger.step(`Selecting: ${method}`);
        await this.dl.waitFor(this.locators.shippingGround(), { state: 'visible', timeout: timingConfig.timeouts.default });
        
        const locator = method.toLowerCase().includes('ground') ? this.locators.shippingGround() : this.locators.shippingNextDay();
        await this.dl.click(locator);
        await this.dl.click(this.locators.shippingMethodContinue());
        await this.waitForPageReady();
    }

    async selectPaymentMethod(method) {
        this.logger.step(`Selecting: ${method}`);
        await this.dl.waitFor(this.locators.paymentCOD(), { state: 'visible', timeout: timingConfig.timeouts.default });
        
        const locator = method.toLowerCase().includes('cod') ? this.locators.paymentCOD() : this.locators.paymentCard();
        await this.dl.click(locator);
        await this.dl.click(this.locators.paymentContinue());
        await this.waitForPageReady();
    }

    async confirmPaymentInfo() {
        this.logger.step('Confirming payment');
        await this.wait(timingConfig.timeouts.short);
        try {
            await this.dl.waitFor(this.locators.paymentInfoContinue(), { state: 'attached', timeout: timingConfig.timeouts.short * 5 });
            await this.dl.click(this.locators.paymentInfoContinue());
            await this.waitForPageReady();
        } catch {
            this.logger.info('Skipping payment info step');
        }
    }

    async confirmOrder() {
        this.logger.step('Confirming order');
        await this.wait(timingConfig.timeouts.medium + timingConfig.timeouts.short);
        await this.dl.click(this.locators.confirm());
        await this.wait(timingConfig.timeouts.long);
        await this.waitForPageReady();
    }

    async getOrderSuccessMessage() {
        await this.dl.waitFor(this.locators.orderSuccess(), { state: 'visible', timeout: timingConfig.timeouts.default });
        return {
            title: await this.dl.getText(this.locators.orderSuccess()),
            details: await this.dl.getText(this.locators.orderDetails())
        };
    }

    async isOrderConfirmed() {
        return await this.dl.isVisible(this.locators.orderSuccess());
    }

    async getOrderNumber() {
        await this.wait(timingConfig.timeouts.short);
        const text = await this.dl.getText(this.locators.orderDetails());
        const match = text.match(/Order number:\s*(\d+)/);
        return match ? match[1] : 'N/A';
    }
}

module.exports = CheckoutPage;

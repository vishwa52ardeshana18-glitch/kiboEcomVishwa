const BasePage = require('./BasePage');
const DynamicLocator = require('../utils/DynamicLocator');
const Logger = require('../utils/Logger');
const timingConfig = require('../config/timing.config');

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.logger = new Logger('CartPage');
        this.dl = new DynamicLocator(page);
        this.dl.setLogger(this.logger);
        
        this.locators = {
            cartItems: () => this.dl.createByCss('.cart-item-row'),
            productName: () => this.dl.createByCss('td.product a'),
            productPrice: () => this.dl.createByCss('.product-unit-price'),
            quantityInput: () => this.dl.createByCss('.qty-input'),
            updateCart: () => this.dl.createByValue('Update cart'),
            removeBtn: () => this.dl.createByCss('.remove-btn'),
            checkout: () => this.dl.createByText('Checkout'),
            termsCheckbox: () => this.dl.createByName('termsofservice')
        };
    }

    async getCartItemCount() {
        return await this.dl.count(this.locators.cartItems());
    }

    async getCartProductNames() {
        return await this.dl.getAllTexts(this.locators.productName());
    }

    async isProductInCart(productName) {
        const names = await this.getCartProductNames();
        return names.some(n => n.toLowerCase().includes(productName.toLowerCase()));
    }

    async proceedToCheckout() {
        this.logger.step('Proceeding to checkout');
        
        const termsLocator = this.locators.termsCheckbox();
        if (await this.dl.isVisible(termsLocator)) {
            await this.dl.check(termsLocator);
        }
        
        await this.wait(timingConfig.timeouts.short);
        await this.dl.click(this.locators.checkout());
        await this.waitForPageReady();
    }

    async isCartEmpty() {
        return await this.getCartItemCount() === 0;
    }
}

module.exports = CartPage;

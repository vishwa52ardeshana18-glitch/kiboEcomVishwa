class ElementUtils {
    constructor(page) {
        this.page = page;
    }

    async click(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.click({ timeout: options.clickTimeout || 30000, ...options });
        return locator;
    }

    async fill(selector, value, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.fill(value, options);
        return locator;
    }

    async type(selector, text, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.type(text, options);
        return locator;
    }

    async press(selector, key, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.press(key, options);
        return locator;
    }

    async getText(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        return await locator.textContent(options);
    }

    async getInnerText(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        return await locator.innerText(options);
    }

    async getAttribute(selector, attribute, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        return await locator.getAttribute(attribute);
    }

    async isVisible(selector, options = {}) {
        return await this.page.locator(selector).first().isVisible({ timeout: options.timeout || 5000 });
    }

    async isHidden(selector, options = {}) {
        return await this.page.locator(selector).first().isHidden({ timeout: options.timeout || 5000 });
    }

    async isEnabled(selector, options = {}) {
        return await this.page.locator(selector).first().isEnabled({ timeout: options.timeout || 5000 });
    }

    async isDisabled(selector, options = {}) {
        return await this.page.locator(selector).first().isDisabled({ timeout: options.timeout || 5000 });
    }

    async isChecked(selector, options = {}) {
        return await this.page.locator(selector).first().isChecked({ timeout: options.timeout || 5000 });
    }

    async check(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.check({ timeout: options.clickTimeout || 30000, ...options });
        return locator;
    }

    async uncheck(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.uncheck({ timeout: options.clickTimeout || 30000, ...options });
        return locator;
    }

    async selectOption(selector, value, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.selectOption(value, options);
        return locator;
    }

    async selectOptions(selector, values, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.selectOption(values, options);
        return locator;
    }

    async hover(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.hover(options);
        return locator;
    }

    async scrollIntoView(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.scrollIntoViewIfNeeded(options);
        return locator;
    }

    async dragAndDrop(sourceSelector, targetSelector, options = {}) {
        const source = this.page.locator(sourceSelector).first();
        const target = this.page.locator(targetSelector).first();
        
        await source.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await target.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        
        await source.dragTo(target, options);
        return { source, target };
    }

    async uploadFile(selector, filePath, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.setInputFiles(filePath, options);
        return locator;
    }

    async clear(selector, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        await locator.clear();
        return locator;
    }

    async count(selector) {
        return await this.page.locator(selector).count();
    }

    async getAllTexts(selector, options = {}) {
        const count = await this.count(selector);
        const texts = [];
        for (let i = 0; i < count; i++) {
            texts.push(await this.page.locator(selector).nth(i).textContent(options));
        }
        return texts;
    }

    async getAllAttributes(selector, attribute, options = {}) {
        const count = await this.count(selector);
        const attributes = [];
        for (let i = 0; i < count; i++) {
            attributes.push(await this.page.locator(selector).nth(i).getAttribute(attribute));
        }
        return attributes;
    }

    async fillForm(formData, selectorMap) {
        const results = {};
        for (const [fieldName, value] of Object.entries(formData)) {
            const selector = selectorMap[fieldName];
            if (selector) {
                try {
                    await this.fill(selector, value);
                    results[fieldName] = { success: true };
                } catch (error) {
                    results[fieldName] = { success: false, error: error.message };
                }
            } else {
                results[fieldName] = { success: false, error: 'Selector not found' };
            }
        }
        return results;
    }

    async clickMultiple(selector, options = {}) {
        const count = await this.count(selector);
        for (let i = 0; i < count; i++) {
            await this.page.locator(selector).nth(i).click(options);
        }
        return count;
    }

    async waitAndClick(selector, maxRetries = 3, delay = 1000) {
        for (let i = 0; i < maxRetries; i++) {
            try {
                await this.click(selector);
                return;
            } catch (error) {
                if (i === maxRetries - 1) throw error;
                await this.page.waitForTimeout(delay);
            }
        }
    }

    async waitAndFill(selector, value, maxRetries = 3, delay = 1000) {
        for (let i = 0; i < maxRetries; i++) {
            try {
                await this.fill(selector, value);
                return;
            } catch (error) {
                if (i === maxRetries - 1) throw error;
                await this.page.waitForTimeout(delay);
            }
        }
    }

    async assertText(selector, expectedText, options = {}) {
        const actualText = await this.getText(selector, options);
        expect(actualText).toContain(expectedText);
    }

    async assertValue(selector, expectedValue, options = {}) {
        const locator = this.page.locator(selector).first();
        await locator.waitFor({ state: 'attached', timeout: options.timeout || 30000 });
        const actualValue = await locator.inputValue();
        expect(actualValue).toBe(expectedValue);
    }

    async assertVisible(selector, options = {}) {
        const isVisible = await this.isVisible(selector, options);
        expect(isVisible).toBe(true);
    }

    async assertHidden(selector, options = {}) {
        const isHidden = await this.isHidden(selector, options);
        expect(isHidden).toBe(true);
    }

    async assertEnabled(selector, options = {}) {
        const isEnabled = await this.isEnabled(selector, options);
        expect(isEnabled).toBe(true);
    }

    async assertDisabled(selector, options = {}) {
        const isDisabled = await this.isDisabled(selector, options);
        expect(isDisabled).toBe(true);
    }

    async assertChecked(selector, options = {}) {
        const isChecked = await this.isChecked(selector, options);
        expect(isChecked).toBe(true);
    }
}

module.exports = ElementUtils;

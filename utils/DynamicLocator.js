const { locators } = require('@playwright/test');

class DynamicLocator {
    constructor(page) {
        this.page = page;
        this.logger = null;
    }

    setLogger(logger) {
        this.logger = logger;
    }

    log(level, message) {
        if (this.logger) {
            this.logger[level](message);
        }
    }

    createById(partialId, options = {}) {
        return {
            selector: `[id*="${partialId}"]`,
            strategy: 'id-contains',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by ID containing: ${partialId}`);
                return this.page.locator(`[id*="${partialId}"]`);
            }
        };
    }

    createByName(name, options = {}) {
        return {
            selector: `[name="${name}"]`,
            strategy: 'name',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by name: ${name}`);
                return this.page.locator(`[name="${name}"]`, options);
            }
        };
    }

    createByText(text, options = {}) {
        return {
            selector: `text=${text}`,
            strategy: 'text',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by text: ${text}`);
                return this.page.locator(`text=${text}`, options);
            }
        };
    }

    createByPlaceholder(placeholder, options = {}) {
        return {
            selector: `[placeholder="${placeholder}"]`,
            strategy: 'placeholder',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by placeholder: ${placeholder}`);
                return this.page.locator(`[placeholder="${placeholder}"]`, options);
            }
        };
    }

    createByValue(value, options = {}) {
        return {
            selector: `[value="${value}"]`,
            strategy: 'value',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by value: ${value}`);
                return this.page.locator(`[value="${value}"]`, options);
            }
        };
    }

    createByXPath(xpath, options = {}) {
        return {
            selector: xpath,
            strategy: 'xpath',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by XPath: ${xpath}`);
                return this.page.locator(`xpath=${xpath}`, options);
            }
        };
    }

    createByCss(css, options = {}) {
        return {
            selector: css,
            strategy: 'css',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by CSS: ${css}`);
                return this.page.locator(css, options);
            }
        };
    }

    createByClass(className, options = {}) {
        return {
            selector: `.${className}`,
            strategy: 'class',
            options,
            resolve: async () => {
                this.log('debug', `Resolving locator by class: ${className}`);
                return this.page.locator(`.${className}`, options);
            }
        };
    }

    createChainLocator(baseLocator, chainSelector, options = {}) {
        return {
            selector: `${baseLocator.selector} ${chainSelector}`,
            strategy: 'chain',
            base: baseLocator,
            chain: chainSelector,
            options,
            resolve: async () => {
                this.log('debug', `Resolving chained locator: ${baseLocator.selector} -> ${chainSelector}`);
                const base = await baseLocator.resolve();
                return base.locator(chainSelector, options);
            }
        };
    }

    createNthLocator(locator, index, options = {}) {
        return {
            selector: `${locator.selector} >> nth=${index}`,
            strategy: 'nth',
            parent: locator,
            index,
            options,
            resolve: async () => {
                this.log('debug', `Resolving ${index}th locator of: ${locator.selector}`);
                const parent = await locator.resolve();
                return parent.nth(index);
            }
        };
    }

    createParameterizedLocator(template, params) {
        return {
            selector: template,
            params,
            strategy: 'parameterized',
            resolve: async () => {
                let selector = template;
                for (const [key, value] of Object.entries(params)) {
                    selector = selector.replace(`{${key}}`, value);
                }
                this.log('debug', `Resolving parameterized locator: ${selector}`);
                return this.page.locator(selector);
            }
        };
    }

    async waitFor(locator, options = {}) {
        const resolved = await locator.resolve();
        const timeout = options.timeout || 60000;
        const state = options.state || 'visible';
        await resolved.waitFor({ state, timeout });
        return resolved;
    }

    async click(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.click(options);
    }

    async fill(locator, value, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.fill(value, options);
    }

    async getText(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        return await resolved.textContent(options);
    }

    async isVisible(locator, options = {}) {
        const resolved = await locator.resolve();
        return await resolved.isVisible(options);
    }

    async isEnabled(locator, options = {}) {
        const resolved = await locator.resolve();
        return await resolved.isEnabled(options);
    }

    async count(locator, options = {}) {
        const resolved = await locator.resolve();
        return await resolved.count();
    }

    async selectOption(locator, value, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.selectOption(value, options);
    }

    async check(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.check(options);
    }

    async uncheck(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.uncheck(options);
    }

    async getAttribute(locator, attribute, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        return await resolved.getAttribute(attribute);
    }

    async isChecked(locator, options = {}) {
        const resolved = await locator.resolve();
        return await resolved.isChecked(options);
    }

    async hover(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.hover(options);
    }

    async scrollIntoViewIfNeeded(locator, options = {}) {
        const resolved = await this.waitFor(locator, { state: 'attached', ...options });
        await resolved.scrollIntoViewIfNeeded(options);
    }

    async getAllTexts(locator, options = {}) {
        const resolved = await locator.resolve();
        const count = await resolved.count();
        const texts = [];
        for (let i = 0; i < count; i++) {
            texts.push(await resolved.nth(i).textContent(options));
        }
        return texts;
    }

    async getAllAttributes(locator, attribute, options = {}) {
        const resolved = await locator.resolve();
        const count = await resolved.count();
        const attributes = [];
        for (let i = 0; i < count; i++) {
            attributes.push(await resolved.nth(i).getAttribute(attribute));
        }
        return attributes;
    }

    async fillForm(formData, locatorMap) {
        for (const [field, value] of Object.entries(formData)) {
            const locator = locatorMap[field];
            if (locator) {
                this.log('info', `Filling form field: ${field} = ${value}`);
                await this.fill(locator, value);
            } else {
                this.log('warn', `No locator found for form field: ${field}`);
            }
        }
    }

    async clickAll(locator, options = {}) {
        const resolved = await locator.resolve();
        const count = await resolved.count();
        for (let i = 0; i < count; i++) {
            await resolved.nth(i).click(options);
        }
        return count;
    }

    async waitForNavigation(action, options = {}) {
        const timeout = options.timeout || 60000;
        await Promise.all([
            this.page.waitForNavigation({ timeout, ...options }),
            action()
        ]);
    }

    async retry(fn, maxAttempts = 3, delay = 1000) {
        let lastError;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                this.log('debug', `Attempt ${attempt}/${maxAttempts}`);
                return await fn();
            } catch (error) {
                lastError = error;
                if (attempt < maxAttempts) {
                    this.log('debug', `Retry in ${delay}ms...`);
                    await this.page.waitForTimeout(delay);
                }
            }
        }
        throw lastError;
    }

    async waitForUrl(urlPattern, options = {}) {
        const timeout = options.timeout || 60000;
        await this.page.waitForURL(urlPattern, { timeout, ...options });
    }

    async waitForLoadState(state = 'load', options = {}) {
        const timeout = options.timeout || 60000;
        await this.page.waitForLoadState(state, { timeout });
    }
}

module.exports = DynamicLocator;

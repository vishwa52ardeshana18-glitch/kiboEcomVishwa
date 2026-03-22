class WaitUtils {
    constructor(page) {
        this.page = page;
    }

    async forSelector(selector, options = {}) {
        const timeout = options.timeout || 30000;
        const state = options.state || 'visible';
        const pollInterval = options.pollInterval || 100;
        
        return await this.page.waitForSelector(selector, { 
            timeout, 
            state,
            polling: pollInterval
        });
    }

    async forLoadState(state = 'networkidle', options = {}) {
        const timeout = options.timeout || 60000;
        await this.page.waitForLoadState(state, { timeout });
    }

    async forNavigation(options = {}) {
        const timeout = options.timeout || 60000;
        await this.page.waitForLoadState('domcontentloaded');
        await Promise.all([
            this.page.waitForNavigation({ timeout, ...options }),
        ]);
    }

    async forURL(urlPattern, options = {}) {
        const timeout = options.timeout || 60000;
        await this.page.waitForURL(urlPattern, { timeout, ...options });
    }

    async forFunction(fn, options = {}) {
        const timeout = options.timeout || 30000;
        const polling = options.polling || 100;
        return await this.page.waitForFunction(fn, { timeout, polling });
    }

    async forCondition(condition, options = {}) {
        const timeout = options.timeout || 30000;
        const interval = options.interval || 500;
        const maxAttempts = Math.floor(timeout / interval);
        
        for (let i = 0; i < maxAttempts; i++) {
            if (await condition()) {
                return true;
            }
            await this.page.waitForTimeout(interval);
        }
        throw new Error(`Condition not met within ${timeout}ms`);
    }

    async forElementVisible(selector, options = {}) {
        return await this.forSelector(selector, { ...options, state: 'visible' });
    }

    async forElementAttached(selector, options = {}) {
        return await this.forSelector(selector, { ...options, state: 'attached' });
    }

    async forElementDetached(selector, options = {}) {
        return await this.forSelector(selector, { ...options, state: 'detached' });
    }

    async forElementHidden(selector, options = {}) {
        return await this.forSelector(selector, { ...options, state: 'hidden' });
    }

    async forText(selector, text, options = {}) {
        const timeout = options.timeout || 30000;
        const polling = options.polling || 100;
        
        return await this.page.waitForFunction(
            (sel, expectedText) => {
                const el = document.querySelector(sel);
                return el && el.textContent.includes(expectedText);
            },
            selector,
            text,
            { timeout, polling }
        );
    }

    async forValue(selector, value, options = {}) {
        const timeout = options.timeout || 30000;
        const polling = options.polling || 100;
        
        return await this.page.waitForFunction(
            (sel, expectedValue) => {
                const el = document.querySelector(sel);
                return el && el.value === expectedValue;
            },
            selector,
            value,
            { timeout, polling }
        );
    }

    async forClickable(selector, options = {}) {
        await this.forElementVisible(selector, options);
        
        const timeout = options.timeout || 30000;
        const polling = options.polling || 100;
        
        return await this.page.waitForFunction(
            (sel) => {
                const el = document.querySelector(sel);
                if (!el) return false;
                const style = window.getComputedStyle(el);
                const rect = el.getBoundingClientRect();
                return el.offsetParent !== null &&
                       style.visibility !== 'hidden' &&
                       style.display !== 'none' &&
                       rect.width > 0 &&
                       rect.height > 0 &&
                       !el.disabled;
            },
            selector,
            { timeout, polling }
        );
    }

    async forPageReady(options = {}) {
        await this.forLoadState('domcontentloaded');
        await this.forLoadState('networkidle', options);
    }

    async forAjaxComplete(timeout = 10000) {
        return await this.page.waitForFunction(
            () => {
                return window.jQuery === undefined || window.jQuery.active === 0;
            },
            { timeout }
        );
    }

    async forElementCount(selector, minCount, options = {}) {
        const timeout = options.timeout || 30000;
        const polling = options.polling || 100;
        
        return await this.page.waitForFunction(
            (sel, min) => {
                return document.querySelectorAll(sel).length >= min;
            },
            selector,
            minCount,
            { timeout, polling }
        );
    }

    async retry(fn, maxAttempts = 3, delay = 1000) {
        let lastError;
        for (let i = 1; i <= maxAttempts; i++) {
            try {
                return await fn();
            } catch (error) {
                lastError = error;
                if (i < maxAttempts) {
                    await this.page.waitForTimeout(delay);
                }
            }
        }
        throw lastError;
    }

    async wait(ms) {
        await this.page.waitForTimeout(ms);
    }

    async forStaleElement(selector, options = {}) {
        const timeout = options.timeout || 30000;
        const maxAttempts = options.maxAttempts || 5;
        
        for (let i = 0; i < maxAttempts; i++) {
            try {
                const element = await this.page.locator(selector).first();
                await element.waitFor({ state: 'attached', timeout });
                return element;
            } catch {
                await this.page.waitForTimeout(500);
            }
        }
        throw new Error(`Element ${selector} never became stale or available`);
    }

    async forDialog(action = 'accept', options = {}) {
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error('Dialog timeout'));
            }, options.timeout || 30000);

            this.page.on('dialog', async dialog => {
                clearTimeout(timeout);
                if (options.beforeAction) {
                    await options.beforeAction(dialog);
                }
                if (action === 'accept') {
                    await dialog.accept(options.acceptText);
                } else {
                    await dialog.dismiss();
                }
                resolve(dialog);
            });
        });
    }
}

module.exports = WaitUtils;

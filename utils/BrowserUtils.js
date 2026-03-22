const { chromium, firefox, webkit } = require('playwright');

class BrowserFactory {
    static browserTypes = {
        chromium: 'chromium',
        firefox: 'firefox',
        webkit: 'webkit'
    };

    static async createBrowser(type = 'chromium', options = {}) {
        const browserType = this.browserTypes[type] || 'chromium';
        const launchOptions = this.getLaunchOptions(browserType, options);
        
        const browser = await {
            chromium: () => chromium.launch(launchOptions),
            firefox: () => firefox.launch(launchOptions),
            webkit: () => webkit.launch(launchOptions)
        }[browserType]();

        return browser;
    }

    static getLaunchOptions(browserType, options = {}) {
        const defaults = {
            headless: process.env.HEADLESS !== 'false',
            slowMo: parseInt(process.env.SLOW_MO) || 0,
            args: [
                '--disable-blink-features=AutomationControlled',
                '--disable-dev-shm-usage',
                '--no-sandbox'
            ]
        };

        const browserSpecific = {
            chromium: {
                args: [
                    ...defaults.args,
                    '--disable-gpu',
                    '--disable-extensions',
                    '--disable-software-rasterizer'
                ]
            },
            firefox: {
                args: [
                    ...defaults.args
                ]
            },
            webkit: {
                args: [
                    ...defaults.args
                ]
            }
        };

        return {
            ...defaults,
            ...browserSpecific[browserType],
            ...options
        };
    }

    static async createContext(browser, options = {}) {
        const contextOptions = {
            viewport: options.viewport || { width: 1280, height: 720 },
            userAgent: options.userAgent,
            locale: options.locale || 'en-US',
            timezoneId: options.timezoneId || 'America/New_York',
            permissions: options.permissions || [],
            ignoreHTTPSErrors: options.ignoreHTTPSErrors !== false,
            recordVideoDir: options.recordVideo ? './reports/videos' : undefined,
            storageState: options.storageState
        };

        return await browser.newContext(contextOptions);
    }

    static async createPage(context, options = {}) {
        const page = await context.newPage();
        
        if (options.screenshots) {
            await page.screenshot({
                path: options.screenshotPath || './reports/screenshots',
                fullPage: options.fullPage || false
            });
        }

        if (options.tracing) {
            await page.context().tracing.start({
                screenshots: true,
                snapshots: true
            });
        }

        return page;
    }

    static async setupPage(page, options = {}) {
        if (options.defaultTimeout) {
            page.setDefaultTimeout(options.defaultTimeout);
        }
        
        if (options.defaultNavigationTimeout) {
            page.setDefaultNavigationTimeout(options.defaultNavigationTimeout);
        }

        if (options.route) {
            await page.route(options.route.url, options.route.handler);
        }

        if (options.addInitScript) {
            await page.addInitScript(options.addInitScript);
        }

        return page;
    }

    static async closePage(page) {
        if (page) {
            await page.close();
        }
    }

    static async closeContext(context) {
        if (context) {
            await context.close();
        }
    }

    static async closeBrowser(browser) {
        if (browser) {
            await browser.close();
        }
    }

    static async cleanup(browser, context, page) {
        await this.closePage(page);
        await this.closeContext(context);
        await this.closeBrowser(browser);
    }
}

class BrowserManager {
    constructor() {
        this.browser = null;
        this.context = null;
        this.page = null;
    }

    async initialize(type = 'chromium', options = {}) {
        this.browser = await BrowserFactory.createBrowser(type, options);
        this.context = await BrowserFactory.createContext(this.browser, options);
        this.page = await BrowserFactory.createPage(this.context, options);
        await BrowserFactory.setupPage(this.page, options);
        
        return this.page;
    }

    async cleanup() {
        await BrowserFactory.cleanup(this.browser, this.context, this.page);
        this.browser = null;
        this.context = null;
        this.page = null;
    }

    getPage() {
        return this.page;
    }

    getContext() {
        return this.context;
    }

    getBrowser() {
        return this.browser;
    }
}

class DeviceManager {
    static devices = {
        'iPhone 11': {
            viewport: { width: 414, height: 896 },
            userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.2 Mobile/15E148 Safari/604.1'
        },
        'iPad': {
            viewport: { width: 768, height: 1024 },
            userAgent: 'Mozilla/5.0 (iPad; CPU OS 13_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.2 Mobile/15E148 Safari/604.1'
        },
        'Pixel 2': {
            viewport: { width: 411, height: 731 },
            userAgent: 'Mozilla/5.0 (Linux; Android 8.0.0; Pixel 2 Build/OPD1.170816.004) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
        },
        'Samsung Galaxy S9': {
            viewport: { width: 360, height: 740 },
            userAgent: 'Mozilla/5.0 (Linux; Android 8.0.0; SM-G960F Build/R16NW) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
        }
    };

    static getDevice(deviceName) {
        return this.devices[deviceName] || this.devices['iPhone 11'];
    }

    static getAllDevices() {
        return Object.keys(this.devices);
    }
}

module.exports = {
    BrowserFactory,
    BrowserManager,
    DeviceManager
};

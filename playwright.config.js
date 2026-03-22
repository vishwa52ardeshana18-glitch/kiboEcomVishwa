const { defineConfig, devices } = require('@playwright/test');
const config = require('./config');
const path = require('path');
const CustomTestReporter = require('./utils/CustomTestReporter');

const customReporter = new CustomTestReporter({
    outputDir: './reports'
});

module.exports = defineConfig({
    testDir: './tests',
    outputDir: './reports/screenshots',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    
    reporter: [
        ['html', { 
            outputFolder: 'reports/html-report',
            open: 'never'
        }],
        ['json', { 
            outputFile: 'reports/playwright-results.json' 
        }],
        ['list'],
        ['./utils/CustomTestReporter.js']
    ],
    
    use: {
        baseURL: config.baseURL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        actionTimeout: config.timeouts.action,
        navigationTimeout: config.timeouts.pageLoad,
        headless: process.env.HEADLESS !== 'false',
        viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
        acceptDownloads: true,
        storageState: undefined
    },
    
    projects: [
        {
            name: 'chromium',
            use: { 
                ...devices['Desktop Chrome'],
                launchOptions: {
                    args: ['--start-maximized']
                }
            }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }
    ],
    
    webServer: process.env.WEB_SERVER ? {
        command: process.env.WEB_SERVER,
        port: 3000,
        timeout: 120000,
        reuseExistingServer: !process.env.CI
    } : undefined,
    
    timeout: 180000,
    
    expect: {
        timeout: 10000,
        toMatchSnapshot: {
            maxDiffPixels: 100
        }
    }
});

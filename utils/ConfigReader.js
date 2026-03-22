const config = require('../config');

class ConfigReader {
    static getBaseURL() {
        return config.baseURL;
    }

    static getCredentials() {
        return config.credentials;
    }

    static getTestData() {
        return config.testData;
    }

    static getBillingDetails() {
        return config.billingDetails;
    }

    static getTimeouts() {
        return config.timeouts;
    }
}

module.exports = ConfigReader;

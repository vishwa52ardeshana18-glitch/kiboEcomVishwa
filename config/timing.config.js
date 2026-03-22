module.exports = {
    timeouts: {
        default: 30000,
        pageLoad: 60000,
        action: 10000,
        short: 1000,
        medium: 2000,
        long: 5000
    },
    waitFor: {
        networkIdle: 'networkidle',
        domContentLoaded: 'domcontentloaded',
        load: 'load'
    }
};

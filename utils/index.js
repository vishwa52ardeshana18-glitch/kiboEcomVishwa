const Logger = require('./Logger');
const ConfigReader = require('./ConfigReader');
const DynamicLocator = require('./DynamicLocator');
const WaitUtils = require('./WaitUtils');
const ElementUtils = require('./ElementUtils');
const BrowserUtils = require('./BrowserUtils');
const CustomTestReporter = require('./CustomTestReporter');

module.exports = {
    Logger,
    ConfigReader,
    DynamicLocator,
    WaitUtils,
    ElementUtils,
    BrowserFactory: BrowserUtils.BrowserFactory,
    BrowserManager: BrowserUtils.BrowserManager,
    DeviceManager: BrowserUtils.DeviceManager,
    CustomTestReporter
};

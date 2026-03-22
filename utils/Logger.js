class Logger {
    constructor(context) {
        this.context = context || 'TEST';
        this.colors = {
            reset: '\x1b[0m',
            green: '\x1b[32m',
            yellow: '\x1b[33m',
            blue: '\x1b[34m',
            magenta: '\x1b[35m',
            cyan: '\x1b[36m'
        };
    }

    formatMessage(level, message) {
        const timestamp = new Date().toISOString();
        return `[${timestamp}] [${level}] [${this.context}] ${message}`;
    }

    info(message) {
        console.log(`${this.colors.cyan}${this.formatMessage('INFO', message)}${this.colors.reset}`);
    }

    success(message) {
        console.log(`${this.colors.green}${this.formatMessage('SUCCESS', message)}${this.colors.reset}`);
    }

    warn(message) {
        console.log(`${this.colors.yellow}${this.formatMessage('WARN', message)}${this.colors.reset}`);
    }

    error(message) {
        console.log(`${this.colors.magenta}${this.formatMessage('ERROR', message)}${this.colors.reset}`);
    }

    debug(message) {
        if (process.env.DEBUG) {
            console.log(`${this.colors.blue}${this.formatMessage('DEBUG', message)}${this.colors.reset}`);
        }
    }

    step(message) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`${this.colors.cyan}STEP: ${message}${this.colors.reset}`);
        console.log(`${'='.repeat(60)}\n`);
    }
}

module.exports = Logger;

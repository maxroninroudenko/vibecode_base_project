/**
 * Simple logger module with info, warn, and error levels.
 * Adds timestamps and icons for better visibility.
 */

const getTimestamp = () => new Date().toLocaleString('ru-RU');

const styles = {
    reset: '\x1b[0m',
    info: '\x1b[36m', // Cyan
    warn: '\x1b[33m', // Yellow
    error: '\x1b[31m', // Red
};

const logger = {
    /**
     * Log informational message
     * @param {string} message - Message to log
     */
    info: (message) => {
        console.log(`${styles.info}[INFO]  ${getTimestamp()} ℹ️  ${message}${styles.reset}`);
    },

    /**
     * Log warning message
     * @param {string} message - Message to log
     */
    warn: (message) => {
        console.warn(`${styles.warn}[WARN]  ${getTimestamp()} ⚠️  ${message}${styles.reset}`);
    },

    /**
     * Log error message
     * @param {string} message - Message to log
     */
    error: (message) => {
        console.error(`${styles.error}[ERROR] ${getTimestamp()} ❌ ${message}${styles.reset}`);
    }
};

module.exports = logger;

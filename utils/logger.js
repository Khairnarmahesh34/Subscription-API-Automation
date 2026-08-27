const fs = require('fs').promises;
const path = require('path');
const config = require('../config/config');

class Logger {
  constructor() {
    this.logFile = path.resolve(config.logFile);
    this.ensureLogDirectory();
  }

  async ensureLogDirectory() {
    const dir = path.dirname(this.logFile);
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  async log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      message,
      ...data
    };

    const logString = `[${timestamp}] ${level.toUpperCase()}: ${message} ${JSON.stringify(data)}\n`;

    console.log(logString.trim());

    try {
      await fs.appendFile(this.logFile, logString);
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }

    return logEntry;
  }

  async info(message, data = {}) {
    return this.log('info', message, data);
  }

  async error(message, data = {}) {
    return this.log('error', message, data);
  }

  async warn(message, data = {}) {
    return this.log('warn', message, data);
  }

  async debug(message, data = {}) {
    if (config.logLevel === 'debug') {
      return this.log('debug', message, data);
    }
  }
}

module.exports = new Logger();
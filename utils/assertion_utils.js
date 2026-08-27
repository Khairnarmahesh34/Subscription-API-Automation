const logger = require('./logger');
const config = require('../config/config');

class AssertionUtils {
  constructor() {
    this.results = [];
  }

  assertStatus(response, expectedStatus, testName) {
    const passed = response.status === expectedStatus;
    const result = {
      type: 'status',
      testName,
      expected: expectedStatus,
      actual: response.status,
      passed,
      message: passed ? 'Status assertion passed' : `Expected status ${expectedStatus}, got ${response.status}`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Status assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertResponseTime(response, maxTime, testName) {
    const passed = response.duration <= maxTime;
    const result = {
      type: 'responseTime',
      testName,
      expected: `<= ${maxTime}ms`,
      actual: `${response.duration}ms`,
      passed,
      message: passed ? 'Response time assertion passed' : `Response time ${response.duration}ms exceeded ${maxTime}ms`
    };

    this.results.push(result);
    if (!passed) {
      logger.warn(`Response time assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertBodyExists(response, path, testName) {
    const value = this.getNestedValue(response.data, path);
    const passed = value !== undefined;
    const result = {
      type: 'bodyExists',
      testName,
      path,
      expected: 'exists',
      actual: passed ? 'exists' : 'not exists',
      passed,
      message: passed ? `Body path '${path}' exists` : `Body path '${path}' does not exist`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Body exists assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertBodyValue(response, path, expectedValue, testName) {
    const actualValue = this.getNestedValue(response.data, path);
    const passed = actualValue === expectedValue;
    const result = {
      type: 'bodyValue',
      testName,
      path,
      expected: expectedValue,
      actual: actualValue,
      passed,
      message: passed ? `Body value assertion passed` : `Expected '${expectedValue}' at path '${path}', got '${actualValue}'`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Body value assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertBodyType(response, path, expectedType, testName) {
    const value = this.getNestedValue(response.data, path);
    const actualType = Array.isArray(value) ? 'array' : typeof value;
    const passed = actualType === expectedType;
    const result = {
      type: 'bodyType',
      testName,
      path,
      expected: expectedType,
      actual: actualType,
      passed,
      message: passed ? `Body type assertion passed` : `Expected type '${expectedType}' at path '${path}', got '${actualType}'`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Body type assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertBodyContains(response, path, expectedSubstring, testName) {
    let value;
    if (path) {
      value = this.getNestedValue(response.data, path);
    } else {
      value = response.data;
    }
    const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
    const passed = stringValue.includes(expectedSubstring);
    const result = {
      type: 'bodyContains',
      testName,
      path: path || 'body',
      expected: `contains '${expectedSubstring}'`,
      actual: stringValue,
      passed,
      message: passed ? `Body contains assertion passed` : `Body does not contain '${expectedSubstring}'`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Body contains assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertArrayLength(response, path, expectedLength, testName) {
    const value = this.getNestedValue(response.data, path);
    const actualLength = Array.isArray(value) ? value.length : 0;
    const passed = actualLength === expectedLength;
    const result = {
      type: 'arrayLength',
      testName,
      path,
      expected: expectedLength,
      actual: actualLength,
      passed,
      message: passed ? `Array length assertion passed` : `Expected array length ${expectedLength} at path '${path}', got ${actualLength}`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Array length assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertHeaderExists(response, headerName, testName) {
    const headers = response.headers || {};
    const passed = headers[headerName] !== undefined;
    const result = {
      type: 'headerExists',
      testName,
      header: headerName,
      expected: 'exists',
      actual: passed ? 'exists' : 'not exists',
      passed,
      message: passed ? `Header '${headerName}' exists` : `Header '${headerName}' does not exist`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Header exists assertion failed for ${testName}`, result);
    }
    return passed;
  }

  assertHeaderValue(response, headerName, expectedValue, testName) {
    const headers = response.headers || {};
    const actualValue = headers[headerName];
    const passed = actualValue === expectedValue;
    const result = {
      type: 'headerValue',
      testName,
      header: headerName,
      expected: expectedValue,
      actual: actualValue,
      passed,
      message: passed ? `Header value assertion passed` : `Expected header '${headerName}' to be '${expectedValue}', got '${actualValue}'`
    };

    this.results.push(result);
    if (!passed) {
      logger.error(`Header value assertion failed for ${testName}`, result);
    }
    return passed;
  }

  runAssertions(response, assertions, testName) {
    let allPassed = true;

    assertions.forEach(assertion => {
      let passed = false;

      switch (assertion.type) {
        case 'status':
          passed = this.assertStatus(response, assertion.expected, testName);
          break;
        case 'responseTime':
          passed = this.assertResponseTime(response, assertion.max || config.responseTimeThreshold, testName);
          break;
        case 'body':
          if (assertion.exists !== undefined) {
            passed = this.assertBodyExists(response, assertion.path, testName);
          } else if (assertion.expected !== undefined) {
            passed = this.assertBodyValue(response, assertion.path, assertion.expected, testName);
          }
          break;
        case 'bodyType':
          passed = this.assertBodyType(response, assertion.path, assertion.expected, testName);
          break;
        case 'bodyContains':
          passed = this.assertBodyContains(response, assertion.path, assertion.expected, testName);
          break;
        case 'arrayLength':
          passed = this.assertArrayLength(response, assertion.path, assertion.expected, testName);
          break;
        case 'header':
          if (assertion.exists) {
            passed = this.assertHeaderExists(response, assertion.name, testName);
          } else {
            passed = this.assertHeaderValue(response, assertion.name, assertion.expected, testName);
          }
          break;
        default:
          logger.warn(`Unknown assertion type: ${assertion.type}`);
      }

      if (!passed) {
        allPassed = false;
      }
    });

    return allPassed;
  }

  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  getResults() {
    return this.results;
  }

  clearResults() {
    this.results = [];
  }

  getSummary() {
    const total = this.results.length;
    const passed = this.results.filter(r => r.passed).length;
    const failed = total - passed;

    return {
      total,
      passed,
      failed,
      successRate: total > 0 ? (passed / total * 100).toFixed(2) : 0
    };
  }
}

module.exports = AssertionUtils;
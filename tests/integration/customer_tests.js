const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Customer Management';

  // Test 1: List Customers - Positive
  const test1Id = 'customer_list_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.get('/customers');

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'data', exists: true },
      { type: 'bodyType', path: 'data', expected: 'array' }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'List Customers - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers',
      status: response1.status,
      expectedStatus: 200,
      responseTime: response1.duration,
      result: assertions1 ? 'PASS' : 'FAIL',
      errorMessage: response1.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'List Customers - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Get Customer by ID - Positive
  const test2Id = 'customer_get_by_id_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.get('/customers/1');

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'id', exists: true },
      { type: 'body', path: 'name', exists: true },
      { type: 'body', path: 'email', exists: true }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Get Customer by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1',
      status: response2.status,
      expectedStatus: 200,
      responseTime: response2.duration,
      result: assertions2 ? 'PASS' : 'FAIL',
      errorMessage: response2.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test2Id
    );

    results.push({
      testId: test2Id,
      testName: 'Get Customer by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Get Customer Subscriptions - Positive
  const test3Id = 'customer_subscriptions_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.get('/customers/1/subscriptions');

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'data', exists: true },
      { type: 'bodyType', path: 'data', expected: 'array' }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Get Customer Subscriptions - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1/subscriptions',
      status: response3.status,
      expectedStatus: 200,
      responseTime: response3.duration,
      result: assertions3 ? 'PASS' : 'FAIL',
      errorMessage: response3.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test3Id
    );

    results.push({
      testId: test3Id,
      testName: 'Get Customer Subscriptions - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1/subscriptions',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 4: Get Customer Billing - Positive
  const test4Id = 'customer_billing_positive';
  logger.info(`Running ${test4Id}`);

  try {
    const response4 = await apiClient.get('/customers/1/billing');

    const assertions4 = assertionUtils.runAssertions(response4, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'billingInfo', exists: true }
    ], test4Id);

    results.push({
      testId: test4Id,
      testName: 'Get Customer Billing - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1/billing',
      status: response4.status,
      expectedStatus: 200,
      responseTime: response4.duration,
      result: assertions4 ? 'PASS' : 'FAIL',
      errorMessage: response4.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test4Id
    );

    results.push({
      testId: test4Id,
      testName: 'Get Customer Billing - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/customers/1/billing',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 5: Update Customer - Positive
  const test5Id = 'customer_update_positive';
  logger.info(`Running ${test5Id}`);

  try {
    const response5 = await apiClient.put('/customers/1', testData.customers.update.valid);

    const assertions5 = assertionUtils.runAssertions(response5, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'id', expected: '1' },
      { type: 'body', path: 'name', expected: testData.customers.update.valid.name }
    ], test5Id);

    results.push({
      testId: test5Id,
      testName: 'Update Customer - Positive Scenario',
      category,
      method: 'PUT',
      endpoint: '/customers/1',
      status: response5.status,
      expectedStatus: 200,
      responseTime: response5.duration,
      result: assertions5 ? 'PASS' : 'FAIL',
      errorMessage: response5.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Update Customer - Positive Scenario',
      category,
      method: 'PUT',
      endpoint: '/customers/1',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Export Management';

  // Test 1: Export Customers Data - Positive
  const test1Id = 'export_customers_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.post('/export/customers', {
      format: 'csv',
      dateFrom: '2024-01-01',
      dateTo: '2024-12-31'
    });

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'headerValue', header: 'content-type', expected: 'text/csv' },
      { type: 'body', path: 'message', exists: true }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Export Customers Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/customers',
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
      testName: 'Export Customers Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/customers',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Export Transactions Data - Positive
  const test2Id = 'export_transactions_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.post('/export/transactions', {
      format: 'excel',
      dateFrom: '2024-01-01',
      dateTo: '2024-12-31'
    });

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'headerValue', header: 'content-type', expected: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
      { type: 'body', path: 'message', exists: true }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Export Transactions Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/transactions',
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
      testName: 'Export Transactions Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/transactions',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Export Billings Data - Positive
  const test3Id = 'export_billings_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.post('/export/billings', {
      format: 'pdf',
      dateFrom: '2024-01-01',
      dateTo: '2024-12-31'
    });

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'headerValue', header: 'content-type', expected: 'application/pdf' },
      { type: 'body', path: 'message', exists: true }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Export Billings Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/billings',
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
      testName: 'Export Billings Data - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/export/billings',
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

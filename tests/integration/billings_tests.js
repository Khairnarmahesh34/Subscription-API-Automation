const logger = require('../../utils/logger');
const config = require('../../config/config');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Billings';

  const test1Id = 'billings_list';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/billings');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'List Billings',
    category,
    method: 'GET',
    endpoint: '/billings',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };
const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Billings Management';

  // Test 1: Get Billings (List) - Positive
  const test1Id = 'billings_list_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.get('/billings');

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Get Billings (List) - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/billings',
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
      testName: 'Get Billings (List) - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/billings',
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

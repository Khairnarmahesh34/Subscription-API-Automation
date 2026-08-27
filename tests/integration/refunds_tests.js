const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Refunds Management';

  // Test 1: Create Refund - Positive
  const test1Id = 'refunds_create_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.post('/refunds', testData.refunds.create.valid);

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 201 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'id', exists: true },
      { type: 'body', path: 'amount', expected: testData.refunds.create.valid.amount },
      { type: 'body', path: 'status', expected: 'pending' }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Create Refund - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/refunds',
      status: response1.status,
      expectedStatus: 201,
      responseTime: response1.duration,
      result: assertions1 ? 'PASS' : 'FAIL',
      errorMessage: response1.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 201 }],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'Create Refund - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/refunds',
      status: 500,
      expectedStatus: 201,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Get Refunds List - Positive
  const test2Id = 'refunds_list_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.get('/refunds');

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'data', exists: true },
      { type: 'bodyType', path: 'data', expected: 'array' }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Get Refunds List - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/refunds',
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
      testName: 'Get Refunds List - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/refunds',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Get Refund by ID - Positive
  const test3Id = 'refunds_get_by_id_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.get('/refunds/1');

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'id', exists: true },
      { type: 'body', path: 'amount', exists: true },
      { type: 'body', path: 'status', exists: true }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Get Refund by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/refunds/1',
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
      testName: 'Get Refund by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/refunds/1',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 4: Process Refund - Positive
  const test4Id = 'refunds_process_positive';
  logger.info(`Running ${test4Id}`);

  try {
    const response4 = await apiClient.post('/refunds/1/process');

    const assertions4 = assertionUtils.runAssertions(response4, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'message', exists: true },
      { type: 'body', path: 'status', expected: 'processed' }
    ], test4Id);

    results.push({
      testId: test4Id,
      testName: 'Process Refund - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/refunds/1/process',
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
      testName: 'Process Refund - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/refunds/1/process',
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

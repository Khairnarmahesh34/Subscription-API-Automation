const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'KPIs';

  // Test 1: Get KPIs - Positive
  const test1Id = 'get_kpis_positive';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.get('/kpis', {
    params: {
      type: 3,
      start_date: '2025-11-10',
      end_date: '2025-12-09'
    }
  });
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Get KPIs - Positive',
    category,
    method: 'GET',
    endpoint: '/kpis',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  return results;
}

module.exports = { run };
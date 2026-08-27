const logger = require('../../utils/logger');
const config = require('../../config/config');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Audit Logs';

  const test1Id = 'auditlogs_list';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/audit/logs');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'List Audit Logs',
    category,
    method: 'GET',
    endpoint: '/audit/logs',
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

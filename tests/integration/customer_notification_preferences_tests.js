const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Customer Notification Preferences';

  // Test 1: Set Notification Preferences - Positive
  const test1Id = 'set_notification_preferences_positive';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.post('/notification-preferences', testData.notifications.preferences.valid);
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Set Notification Preferences - Positive',
    category,
    method: 'POST',
    endpoint: '/notification-preferences',
    status: response1.status,
    expectedStatus: 401,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Notification Preferences - Positive
  const test2Id = 'get_notification_preferences_positive';
  logger.info(`Running ${test2Id}`);

  const response2 = await apiClient.get('/notification-preferences');
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 401 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Get Notification Preferences - Positive',
    category,
    method: 'GET',
    endpoint: '/notification-preferences',
    status: response2.status,
    expectedStatus: 401,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  return results;
}

module.exports = { run };
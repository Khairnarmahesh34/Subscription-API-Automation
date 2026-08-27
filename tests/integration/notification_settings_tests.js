const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Notification Settings';

  // Test 1: Set Notification Settings - Positive
  const test1Id = 'notification_settings_set_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.post('/setting/notification_settings', testData.notifications.settings.valid);

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 405 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Set Notification Settings - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/setting/notification_settings',
      status: response1.status,
      expectedStatus: 405,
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
      testName: 'Set Notification Settings - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/notification-settings',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Get Notification Settings - Positive
  const test2Id = 'notification_settings_get_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.get('/setting/notification_settings', {
      params: { merchant_id: 4628 }
    });

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Get Notification Settings - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/setting/notification_settings',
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
      testName: 'Get Notification Settings - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/notification-settings',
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

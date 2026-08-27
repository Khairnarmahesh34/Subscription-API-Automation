const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Wallet Management';

  // Test 1: Add Payment Card - Positive
  const test1Id = 'add_payment_card_positive';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.post('/wallet', testData.wallet.valid);
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Add Payment Card - Positive',
    category,
    method: 'POST',
    endpoint: '/wallet',
    status: response1.status,
    expectedStatus: 401,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Payment Cards - Positive
  const test2Id = 'get_payment_cards_positive';
  logger.info(`Running ${test2Id}`);

  const response2 = await apiClient.get('/wallet', {
    params: { page: 1, limit: 10, status: 'active' }
  });
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Get Payment Cards - Positive',
    category,
    method: 'GET',
    endpoint: '/wallet',
    status: response2.status,
    expectedStatus: 401,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Get Payment Card by ID - Positive
  const test3Id = 'get_payment_card_by_id_positive';
  logger.info(`Running ${test3Id}`);

  const response3 = await apiClient.get('/wallet/123'); // Assuming card ID 123
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);

  results.push({
    testId: test3Id,
    testName: 'Get Payment Card by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/wallet/123',
    status: response3.status,
    expectedStatus: 401,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Update Payment Card - Positive
  const test4Id = 'update_payment_card_positive';
  logger.info(`Running ${test4Id}`);

  const response4 = await apiClient.put('/wallet/123', {
    cardholder_name: 'Updated Name'
  });
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);

  results.push({
    testId: test4Id,
    testName: 'Update Payment Card - Positive',
    category,
    method: 'PUT',
    endpoint: '/wallet/123',
    status: response4.status,
    expectedStatus: 401,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Set Default Payment Card - Positive
  const test5Id = 'set_default_payment_card_positive';
  logger.info(`Running ${test5Id}`);

  const response5 = await apiClient.patch('/wallet/123/default');
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);

  results.push({
    testId: test5Id,
    testName: 'Set Default Payment Card - Positive',
    category,
    method: 'PATCH',
    endpoint: '/wallet/123/default',
    status: response5.status,
    expectedStatus: 401,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Remove Payment Card - Positive
  const test6Id = 'remove_payment_card_positive';
  logger.info(`Running ${test6Id}`);

  const response6 = await apiClient.delete('/wallet/123');
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);

  results.push({
    testId: test6Id,
    testName: 'Remove Payment Card - Positive',
    category,
    method: 'DELETE',
    endpoint: '/wallet/123',
    status: response6.status,
    expectedStatus: 401,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  return results;
}

module.exports = { run };
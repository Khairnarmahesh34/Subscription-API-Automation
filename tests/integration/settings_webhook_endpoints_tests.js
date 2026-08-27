const logger = require('../../utils/logger');
const config = require('../../config/config');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Settings - Webhook Endpoints';

  // Test 1: Get Webhook Endpoints - List (Positive)
  const test1Id = 'webhooks_list_positive';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/settings/webhooks');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Get Webhook Endpoints List - Positive',
    category,
    method: 'GET',
    endpoint: '/settings/webhooks',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Webhook Endpoints - List (Negative - Unauthorized)
  const test2Id = 'webhooks_list_negative_unauthorized';
  logger.info(`Running ${test2Id}`);
  const response2 = await apiClient.get('/settings/webhooks', { headers: { 'Authorization': 'Bearer invalid_token' } });
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 401 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Get Webhook Endpoints List - Negative (401 Unauthorized)',
    category,
    method: 'GET',
    endpoint: '/settings/webhooks',
    status: response2.status,
    expectedStatus: 401,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Create Webhook Endpoint (Positive)
  const test3Id = 'webhook_create_positive';
  logger.info(`Running ${test3Id}`);
  const createPayload = {
    url: 'https://example.com/webhook',
    events: ['subscription.created', 'subscription.updated'],
    active: true,
    description: 'Test webhook endpoint'
  };
  const response3 = await apiClient.post('/settings/webhooks', createPayload);
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 201 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);

  results.push({
    testId: test3Id,
    testName: 'Create Webhook Endpoint - Positive',
    category,
    method: 'POST',
    endpoint: '/settings/webhooks',
    status: response3.status,
    expectedStatus: 201,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Create Webhook Endpoint (Negative - Missing URL)
  const test4Id = 'webhook_create_negative_missing_url';
  logger.info(`Running ${test4Id}`);
  const invalidPayload = {
    events: ['subscription.created'],
    active: true
  };
  const response4 = await apiClient.post('/settings/webhooks', invalidPayload);
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);

  results.push({
    testId: test4Id,
    testName: 'Create Webhook Endpoint with Missing URL - Negative',
    category,
    method: 'POST',
    endpoint: '/settings/webhooks',
    status: response4.status,
    expectedStatus: 400,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Create Webhook Endpoint (Negative - Invalid URL Format)
  const test5Id = 'webhook_create_negative_invalid_url';
  logger.info(`Running ${test5Id}`);
  const invalidUrlPayload = {
    url: 'not-a-valid-url',
    events: ['subscription.created'],
    active: true
  };
  const response5 = await apiClient.post('/settings/webhooks', invalidUrlPayload);
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);

  results.push({
    testId: test5Id,
    testName: 'Create Webhook Endpoint with Invalid URL Format - Negative',
    category,
    method: 'POST',
    endpoint: '/settings/webhooks',
    status: response5.status,
    expectedStatus: 400,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Update Webhook Endpoint (Positive)
  const test6Id = 'webhook_update_positive';
  logger.info(`Running ${test6Id}`);
  const updatePayload = {
    url: 'https://example.com/webhook-updated',
    events: ['subscription.created', 'subscription.updated', 'subscription.deleted'],
    description: 'Updated webhook endpoint'
  };
  const response6 = await apiClient.put('/settings/webhooks/1', updatePayload);
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);

  results.push({
    testId: test6Id,
    testName: 'Update Webhook Endpoint - Positive',
    category,
    method: 'PUT',
    endpoint: '/settings/webhooks/1',
    status: response6.status,
    expectedStatus: 200,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Update Webhook Endpoint (Negative - Not Found)
  const test7Id = 'webhook_update_negative_notfound';
  logger.info(`Running ${test7Id}`);
  const response7 = await apiClient.put('/settings/webhooks/99999', updatePayload);
  const assertions7 = assertionUtils.runAssertions(response7, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test7Id);

  results.push({
    testId: test7Id,
    testName: 'Update Non-existent Webhook Endpoint - Negative (404)',
    category,
    method: 'PUT',
    endpoint: '/settings/webhooks/99999',
    status: response7.status,
    expectedStatus: 404,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 8: Update Webhook Endpoint Status (Positive - Activate)
  const test8Id = 'webhook_status_update_positive_activate';
  logger.info(`Running ${test8Id}`);
  const statusPayload = {
    active: true
  };
  const response8 = await apiClient.put('/settings/webhooks/1/status', statusPayload);
  const assertions8 = assertionUtils.runAssertions(response8, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test8Id);

  results.push({
    testId: test8Id,
    testName: 'Update Webhook Endpoint Status - Activate - Positive',
    category,
    method: 'PUT',
    endpoint: '/settings/webhooks/1/status',
    status: response8.status,
    expectedStatus: 200,
    responseTime: response8.duration,
    result: assertions8 ? 'PASS' : 'FAIL',
    errorMessage: response8.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 9: Update Webhook Endpoint Status (Positive - Deactivate)
  const test9Id = 'webhook_status_update_positive_deactivate';
  logger.info(`Running ${test9Id}`);
  const deactivatePayload = {
    active: false
  };
  const response9 = await apiClient.put('/settings/webhooks/1/status', deactivatePayload);
  const assertions9 = assertionUtils.runAssertions(response9, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test9Id);

  results.push({
    testId: test9Id,
    testName: 'Update Webhook Endpoint Status - Deactivate - Positive',
    category,
    method: 'PUT',
    endpoint: '/settings/webhooks/1/status',
    status: response9.status,
    expectedStatus: 200,
    responseTime: response9.duration,
    result: assertions9 ? 'PASS' : 'FAIL',
    errorMessage: response9.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 10: Update Webhook Endpoint Status (Negative - Not Found)
  const test10Id = 'webhook_status_update_negative_notfound';
  logger.info(`Running ${test10Id}`);
  const response10 = await apiClient.put('/settings/webhooks/99999/status', statusPayload);
  const assertions10 = assertionUtils.runAssertions(response10, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test10Id);

  results.push({
    testId: test10Id,
    testName: 'Update Status of Non-existent Webhook - Negative (404)',
    category,
    method: 'PUT',
    endpoint: '/settings/webhooks/99999/status',
    status: response10.status,
    expectedStatus: 404,
    responseTime: response10.duration,
    result: assertions10 ? 'PASS' : 'FAIL',
    errorMessage: response10.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 11: Delete Webhook Endpoint (Positive)
  const test11Id = 'webhook_delete_positive';
  logger.info(`Running ${test11Id}`);
  const response11 = await apiClient.delete('/settings/webhooks/1');
  const assertions11 = assertionUtils.runAssertions(response11, [
    { type: 'status', expected: 204 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test11Id);

  results.push({
    testId: test11Id,
    testName: 'Delete Webhook Endpoint - Positive',
    category,
    method: 'DELETE',
    endpoint: '/settings/webhooks/1',
    status: response11.status,
    expectedStatus: 204,
    responseTime: response11.duration,
    result: assertions11 ? 'PASS' : 'FAIL',
    errorMessage: response11.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 12: Delete Webhook Endpoint (Negative - Not Found)
  const test12Id = 'webhook_delete_negative_notfound';
  logger.info(`Running ${test12Id}`);
  const response12 = await apiClient.delete('/settings/webhooks/99999');
  const assertions12 = assertionUtils.runAssertions(response12, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test12Id);

  results.push({
    testId: test12Id,
    testName: 'Delete Non-existent Webhook Endpoint - Negative (404)',
    category,
    method: 'DELETE',
    endpoint: '/settings/webhooks/99999',
    status: response12.status,
    expectedStatus: 404,
    responseTime: response12.duration,
    result: assertions12 ? 'PASS' : 'FAIL',
    errorMessage: response12.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Manage Team';

  // Test 1: List Members - Positive
  const test1Id = 'list_members_positive';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.get('/manage-team', {
    params: { page: 1, per_page: 10 }
  });
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'List Members - Positive',
    category,
    method: 'GET',
    endpoint: '/manage-team',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Create Member - Positive
  const test2Id = 'create_member_positive';
  logger.info(`Running ${test2Id}`);

  const response2 = await apiClient.post('/manage-team', testData.team.valid);
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Create Member - Positive',
    category,
    method: 'POST',
    endpoint: '/manage-team',
    status: response2.status,
    expectedStatus: 405,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Get Member by ID - Positive
  const test3Id = 'get_member_by_id_positive';
  logger.info(`Running ${test3Id}`);

  const response3 = await apiClient.get('/manage-team/123'); // Assuming member ID 123
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);

  results.push({
    testId: test3Id,
    testName: 'Get Member by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/manage-team/123',
    status: response3.status,
    expectedStatus: 200,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Update Member - Positive
  const test4Id = 'update_member_positive';
  logger.info(`Running ${test4Id}`);

  const response4 = await apiClient.put('/manage-team/123', {
    role: 'editor'
  });
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);

  results.push({
    testId: test4Id,
    testName: 'Update Member - Positive',
    category,
    method: 'PUT',
    endpoint: '/manage-team/123',
    status: response4.status,
    expectedStatus: 405,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Cancel Invite - Positive
  const test5Id = 'cancel_invite_positive';
  logger.info(`Running ${test5Id}`);

  const response5 = await apiClient.post('/manage-team/123/cancel-invite');
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);

  results.push({
    testId: test5Id,
    testName: 'Cancel Invite - Positive',
    category,
    method: 'POST',
    endpoint: '/manage-team/123/cancel-invite',
    status: response5.status,
    expectedStatus: 405,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Upsert Team Permission - Positive
  const test6Id = 'upsert_team_permission_positive';
  logger.info(`Running ${test6Id}`);

  const response6 = await apiClient.post('/manage-team/configure-permissions', testData.team.permissions.valid);
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);

  results.push({
    testId: test6Id,
    testName: 'Upsert Team Permission - Positive',
    category,
    method: 'POST',
    endpoint: '/manage-team/configure-permissions',
    status: response6.status,
    expectedStatus: 405,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Get Upsert Team Permission Copy - Positive
  const test7Id = 'get_upsert_team_permission_copy_positive';
  logger.info(`Running ${test7Id}`);

  const response7 = await apiClient.get('/manage-team/configure-permissions');
  const assertions7 = assertionUtils.runAssertions(response7, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test7Id);

  results.push({
    testId: test7Id,
    testName: 'Get Upsert Team Permission Copy - Positive',
    category,
    method: 'GET',
    endpoint: '/manage-team/configure-permissions',
    status: response7.status,
    expectedStatus: 200,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  return results;
}

module.exports = { run };
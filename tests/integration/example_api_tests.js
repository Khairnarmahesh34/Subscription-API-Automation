const logger = require('../../utils/logger');
const config = require('../../config/config');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Example API';

  // Test 1: Get Examples (Positive)
  const test1Id = 'example_get_all_positive';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/examples');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Get All Examples - Positive',
    category,
    method: 'GET',
    endpoint: '/examples',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Example by ID (Positive)
  const test2Id = 'example_get_by_id_positive';
  logger.info(`Running ${test2Id}`);
  const response2 = await apiClient.get('/examples/1');
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Get Example by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/examples/1',
    status: response2.status,
    expectedStatus: 200,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Get Example by ID (Negative - Not Found)
  const test3Id = 'example_get_by_id_negative_notfound';
  logger.info(`Running ${test3Id}`);
  const response3 = await apiClient.get('/examples/99999');
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);

  results.push({
    testId: test3Id,
    testName: 'Get Example by Invalid ID - Negative (404)',
    category,
    method: 'GET',
    endpoint: '/examples/99999',
    status: response3.status,
    expectedStatus: 404,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Create Example (Positive)
  const test4Id = 'example_create_positive';
  logger.info(`Running ${test4Id}`);
  const createPayload = {
    name: 'New Example',
    description: 'Test example creation',
    type: 'sample'
  };
  const response4 = await apiClient.post('/examples', createPayload);
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 201 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);

  results.push({
    testId: test4Id,
    testName: 'Create Example - Positive',
    category,
    method: 'POST',
    endpoint: '/examples',
    status: response4.status,
    expectedStatus: 201,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Create Example (Negative - Missing Required Fields)
  const test5Id = 'example_create_negative_missing_fields';
  logger.info(`Running ${test5Id}`);
  const invalidPayload = {
    description: 'Missing required name field'
  };
  const response5 = await apiClient.post('/examples', invalidPayload);
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);

  results.push({
    testId: test5Id,
    testName: 'Create Example with Missing Fields - Negative',
    category,
    method: 'POST',
    endpoint: '/examples',
    status: response5.status,
    expectedStatus: 400,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Update Example (Positive)
  const test6Id = 'example_update_positive';
  logger.info(`Running ${test6Id}`);
  const updatePayload = {
    name: 'Updated Example',
    description: 'Updated description',
    type: 'modified'
  };
  const response6 = await apiClient.put('/examples/1', updatePayload);
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);

  results.push({
    testId: test6Id,
    testName: 'Update Example - Positive',
    category,
    method: 'PUT',
    endpoint: '/examples/1',
    status: response6.status,
    expectedStatus: 200,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Update Example (Negative - Not Found)
  const test7Id = 'example_update_negative_notfound';
  logger.info(`Running ${test7Id}`);
  const response7 = await apiClient.put('/examples/99999', updatePayload);
  const assertions7 = assertionUtils.runAssertions(response7, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test7Id);

  results.push({
    testId: test7Id,
    testName: 'Update Non-existent Example - Negative (404)',
    category,
    method: 'PUT',
    endpoint: '/examples/99999',
    status: response7.status,
    expectedStatus: 404,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 8: Partial Update Example (Positive)
  const test8Id = 'example_patch_positive';
  logger.info(`Running ${test8Id}`);
  const patchPayload = {
    description: 'Partially updated description'
  };
  const response8 = await apiClient.patch('/examples/1', patchPayload);
  const assertions8 = assertionUtils.runAssertions(response8, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test8Id);

  results.push({
    testId: test8Id,
    testName: 'Partial Update Example - Positive',
    category,
    method: 'PATCH',
    endpoint: '/examples/1',
    status: response8.status,
    expectedStatus: 200,
    responseTime: response8.duration,
    result: assertions8 ? 'PASS' : 'FAIL',
    errorMessage: response8.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 9: Partial Update Example (Negative - Not Found)
  const test9Id = 'example_patch_negative_notfound';
  logger.info(`Running ${test9Id}`);
  const response9 = await apiClient.patch('/examples/99999', patchPayload);
  const assertions9 = assertionUtils.runAssertions(response9, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test9Id);

  results.push({
    testId: test9Id,
    testName: 'Partial Update Non-existent Example - Negative (404)',
    category,
    method: 'PATCH',
    endpoint: '/examples/99999',
    status: response9.status,
    expectedStatus: 404,
    responseTime: response9.duration,
    result: assertions9 ? 'PASS' : 'FAIL',
    errorMessage: response9.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 10: Delete Example (Positive)
  const test10Id = 'example_delete_positive';
  logger.info(`Running ${test10Id}`);
  const response10 = await apiClient.delete('/examples/1');
  const assertions10 = assertionUtils.runAssertions(response10, [
    { type: 'status', expected: 204 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test10Id);

  results.push({
    testId: test10Id,
    testName: 'Delete Example - Positive',
    category,
    method: 'DELETE',
    endpoint: '/examples/1',
    status: response10.status,
    expectedStatus: 204,
    responseTime: response10.duration,
    result: assertions10 ? 'PASS' : 'FAIL',
    errorMessage: response10.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 11: Delete Example (Negative - Not Found)
  const test11Id = 'example_delete_negative_notfound';
  logger.info(`Running ${test11Id}`);
  const response11 = await apiClient.delete('/examples/99999');
  const assertions11 = assertionUtils.runAssertions(response11, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test11Id);

  results.push({
    testId: test11Id,
    testName: 'Delete Non-existent Example - Negative (404)',
    category,
    method: 'DELETE',
    endpoint: '/examples/99999',
    status: response11.status,
    expectedStatus: 404,
    responseTime: response11.duration,
    result: assertions11 ? 'PASS' : 'FAIL',
    errorMessage: response11.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 12: Custom Response Example (Positive)
  const test12Id = 'example_custom_response_positive';
  logger.info(`Running ${test12Id}`);
  const response12 = await apiClient.get('/examples/custom-response');
  const assertions12 = assertionUtils.runAssertions(response12, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test12Id);

  results.push({
    testId: test12Id,
    testName: 'Get Custom Response Example - Positive',
    category,
    method: 'GET',
    endpoint: '/examples/custom-response',
    status: response12.status,
    expectedStatus: 200,
    responseTime: response12.duration,
    result: assertions12 ? 'PASS' : 'FAIL',
    errorMessage: response12.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 13: Paginated Response Example (Positive)
  const test13Id = 'example_paginated_response_positive';
  logger.info(`Running ${test13Id}`);
  const response13 = await apiClient.get('/examples?page=1&limit=10');
  const assertions13 = assertionUtils.runAssertions(response13, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test13Id);

  results.push({
    testId: test13Id,
    testName: 'Get Paginated Examples - Positive',
    category,
    method: 'GET',
    endpoint: '/examples?page=1&limit=10',
    status: response13.status,
    expectedStatus: 200,
    responseTime: response13.duration,
    result: assertions13 ? 'PASS' : 'FAIL',
    errorMessage: response13.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 14: Paginated Response Example (Negative - Invalid Page)
  const test14Id = 'example_paginated_response_negative_invalid_page';
  logger.info(`Running ${test14Id}`);
  const response14 = await apiClient.get('/examples?page=-1&limit=10');
  const assertions14 = assertionUtils.runAssertions(response14, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test14Id);

  results.push({
    testId: test14Id,
    testName: 'Get Paginated Examples with Invalid Page - Negative',
    category,
    method: 'GET',
    endpoint: '/examples?page=-1&limit=10',
    status: response14.status,
    expectedStatus: 400,
    responseTime: response14.duration,
    result: assertions14 ? 'PASS' : 'FAIL',
    errorMessage: response14.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

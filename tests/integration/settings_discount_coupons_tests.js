const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Settings - Discount Coupons';

  // Test 1: Create Discount Coupon - Positive
  const test1Id = 'create_discount_coupon_positive';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.post('/setting/discount_coupons', testData.coupons.valid);
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 405 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);

  results.push({
    testId: test1Id,
    testName: 'Create Discount Coupon - Positive',
    category,
    method: 'POST',
    endpoint: '/setting/discount_coupons',
    status: response1.status,
    expectedStatus: 401,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Discount Coupons (List) - Positive
  const test2Id = 'get_discount_coupons_list_positive';
  logger.info(`Running ${test2Id}`);

  const response2 = await apiClient.get('/setting/discount_coupons');
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);

  results.push({
    testId: test2Id,
    testName: 'Get Discount Coupons (List) - Positive',
    category,
    method: 'GET',
    endpoint: '/setting/discount_coupons',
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
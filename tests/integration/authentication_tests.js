const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Authentication';

  // Test 1: Sadad Login - Positive
  const test1Id = 'auth_sadad_login_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.authenticateSadad(
      testData.auth.sadad.valid.cellnumber,
      testData.auth.sadad.valid.password
    );

    const assertions1 = assertionUtils.runAssertions(
      { status: 201, data: response1, duration: 0 },
      [
        { type: 'body', path: 'data.token', exists: true },
        { type: 'body', path: 'data.merchant_id', exists: true }
      ],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'Sadad Login - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/login',
      status: 201,
      expectedStatus: 201,
      responseTime: 0,
      result: assertions1 ? 'PASS' : 'FAIL',
      errorMessage: '',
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
      testName: 'Sadad Login - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/login',
      status: 500,
      expectedStatus: 201,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Sadad Login - Negative (Invalid Credentials)
  const test2Id = 'auth_sadad_login_negative';
  logger.info(`Running ${test2Id}`);

  try {
    await apiClient.authenticateSadad(
      testData.auth.sadad.invalid.cellnumber,
      testData.auth.sadad.invalid.password
    );
    // If we reach here, authentication should have failed
    results.push({
      testId: test2Id,
      testName: 'Sadad Login - Negative Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/login',
      status: 200,
      expectedStatus: 401,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: 'Authentication should have failed',
      assertionResults: []
    });
  } catch (error) {
    const assertions2 = assertionUtils.runAssertions(
      { status: 401, error: error.message, duration: 0 },
      [{ type: 'status', expected: 401 }],
      test2Id
    );

    results.push({
      testId: test2Id,
      testName: 'Sadad Login - Negative Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/login',
      status: 401,
      expectedStatus: 401,
      responseTime: 0,
      result: assertions2 ? 'PASS' : 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Sadad Verify - Positive
  const test3Id = 'auth_sadad_verify_positive';
  logger.info(`Running ${test3Id}`);

  if (apiClient.token) {
    const response3 = await apiClient.verifySadad(
      testData.auth.sadad.valid.otp,
      testData.auth.sadad.valid.deviceId
    );

    const assertions3 = response3 ? assertionUtils.runAssertions(
      { status: 200, data: response3, duration: 0 },
      [
        { type: 'body', path: 'token', exists: true },
        { type: 'body', path: 'role_id', expected: 1 }
      ],
      test3Id
    ) : false;

    results.push({
      testId: test3Id,
      testName: 'Sadad Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/verify',
      status: response3 ? 200 : 500,
      expectedStatus: 200,
      responseTime: 0,
      result: assertions3 ? 'PASS' : 'FAIL',
      errorMessage: response3 ? '' : 'Verification failed',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } else {
    results.push({
      testId: test3Id,
      testName: 'Sadad Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/verify',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: 'No token available for verification',
      assertionResults: []
    });
  }

  // Test 4: Customer Login - Positive
  const test4Id = 'auth_customer_login_positive';
  logger.info(`Running ${test4Id}`);

  try {
    const response4 = await apiClient.authenticateCustomer(testData.auth.customer.valid.cellnumber);

    const assertions4 = assertionUtils.runAssertions(
      { status: 200, data: response4, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test4Id
    );

    results.push({
      testId: test4Id,
      testName: 'Customer Login - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/customer/login',
      status: 200,
      expectedStatus: 200,
      responseTime: 0,
      result: assertions4 ? 'PASS' : 'FAIL',
      errorMessage: '',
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
      testName: 'Customer Login - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/customer/login',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 5: Customer Verify - Positive
  const test5Id = 'auth_customer_verify_positive';
  logger.info(`Running ${test5Id}`);

  try {
    const response5 = await apiClient.verifyCustomer(
      testData.auth.customer.valid.cellnumber,
      testData.auth.customer.valid.otp
    );

    const assertions5 = assertionUtils.runAssertions(
      { status: 200, data: response5, duration: 0 },
      [
        { type: 'body', path: 'token', exists: true },
        { type: 'body', path: 'role_id', expected: 2 }
      ],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Customer Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/customer/verify',
      status: 200,
      expectedStatus: 200,
      responseTime: 0,
      result: assertions5 ? 'PASS' : 'FAIL',
      errorMessage: '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Customer Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/customer/verify',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 6: Logout - Positive
  const test6Id = 'auth_logout_positive';
  logger.info(`Running ${test6Id}`);

  const response6 = await apiClient.post('/auth/logout');

  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);

  results.push({
    testId: test6Id,
    testName: 'Logout - Positive Scenario',
    category,
    method: 'POST',
    endpoint: '/auth/logout',
    status: response6.status,
    expectedStatus: 200,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Local Authentication';

  // Test 1: Register User - Positive
  const test1Id = 'local_auth_register_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.get('/auth/local/register', { params: testData.auth.local.register.valid });

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Register User - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/register',
      status: response1.status,
      expectedStatus: 200,
      responseTime: response1.duration,
      result: assertions1 ? 'PASS' : 'FAIL',
      errorMessage: response1.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'Register User - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/register',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Login User - Positive
  const test2Id = 'local_auth_login_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.get('/auth/local/login', {
      params: {
        email: testData.auth.local.login.valid.email,
        password: testData.auth.local.login.valid.password
      }
    });

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Login User - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/login',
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
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test2Id
    );

    results.push({
      testId: test2Id,
      testName: 'Login User - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/login',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Refresh Token - Positive
  const test3Id = 'local_auth_refresh_token_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.get('/auth/local/refresh', {
      params: { refreshToken: testData.auth.local.refresh.valid.refreshToken }
    });

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Refresh Token - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/refresh',
      status: response3.status,
      expectedStatus: 200,
      responseTime: response3.duration,
      result: assertions3 ? 'PASS' : 'FAIL',
      errorMessage: response3.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test3Id
    );

    results.push({
      testId: test3Id,
      testName: 'Refresh Token - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/auth/local/refresh',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 4: Logout (Local Auth) - Positive
  const test4Id = 'local_auth_logout_positive';
  logger.info(`Running ${test4Id}`);

  try {
    const response4 = await apiClient.get('/auth/local/logout');

    const assertions4 = assertionUtils.runAssertions(response4, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test4Id);

    results.push({
      testId: test4Id,
      testName: 'Logout (Local Auth) - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/logout',
      status: response4.status,
      expectedStatus: 200,
      responseTime: response4.duration,
      result: assertions4 ? 'PASS' : 'FAIL',
      errorMessage: response4.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test4Id
    );

    results.push({
      testId: test4Id,
      testName: 'Logout (Local Auth) - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/logout',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 5: Forgot Password - Positive
  const test5Id = 'local_auth_forgot_password_positive';
  logger.info(`Running ${test5Id}`);

  try {
    const response5 = await apiClient.get('/auth/local/forgot-password', {
      params: { email: testData.auth.local.forgotPassword.valid.email }
    });

    const assertions5 = assertionUtils.runAssertions(response5, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test5Id);

    results.push({
      testId: test5Id,
      testName: 'Forgot Password - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/forgot-password',
      status: response5.status,
      expectedStatus: 200,
      responseTime: response5.duration,
      result: assertions5 ? 'PASS' : 'FAIL',
      errorMessage: response5.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Forgot Password - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/auth/local/forgot-password',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 6: Reset Password - Positive
  const test6Id = 'local_auth_reset_password_positive';
  logger.info(`Running ${test6Id}`);

  try {
    const response6 = await apiClient.get('/auth/local/reset-password', {
      params: {
        token: testData.auth.local.resetPassword.valid.token,
        password: testData.auth.local.resetPassword.valid.password
      }
    });

    const assertions6 = assertionUtils.runAssertions(response6, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test6Id);

    results.push({
      testId: test6Id,
      testName: 'Reset Password - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/reset-password',
      status: response6.status,
      expectedStatus: 200,
      responseTime: response6.duration,
      result: assertions6 ? 'PASS' : 'FAIL',
      errorMessage: response6.error || '',
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  } catch (error) {
    assertionUtils.runAssertions(
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test6Id
    );

    results.push({
      testId: test6Id,
      testName: 'Reset Password - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/auth/local/reset-password',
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

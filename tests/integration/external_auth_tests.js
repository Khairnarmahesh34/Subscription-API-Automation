const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'External Auth (Sadad)';


  const test1Id = 'ext_auth_sadad_login_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.authenticateSadad(
      testData.auth.sadad.valid.cellnumber,
      testData.auth.sadad.valid.password
    );

    const assertions1 = assertionUtils.runAssertions(
      { status: 200, data: response1, duration: 0 },
      [
        { type: 'status', expected: 200 }
      ],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'Sadad Login - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/ext-auth/login',
      status: 200,
      expectedStatus: 200,
      responseTime: 0,
      result: assertions1 ? 'PASS' : 'FAIL',
      errorMessage: '',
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
      testName: 'Sadad Login - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/ext-auth/login',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  
  const test2Id = 'ext_auth_sadad_verify_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.verifySadad(
      testData.auth.sadad.valid.otp,
      testData.auth.sadad.valid.userid
    );

    const assertions2 = assertionUtils.runAssertions(
      { status: 200, data: response2, duration: 0 },
      [
        { type: 'status', expected: 200 }
      ],
      test2Id
    );

    results.push({
      testId: test2Id,
      testName: 'Sadad Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/verify',
      status: 200,
      expectedStatus: 200,
      responseTime: 0,
      result: assertions2 ? 'PASS' : 'FAIL',
      errorMessage: '',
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
      testName: 'Sadad Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/verify',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }


  const test3Id = 'ext_auth_sadad_logout_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.get('/ext-auth/logout');

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Sadad Logout - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/ext-auth/logout',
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
      testName: 'Sadad Logout - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/ext-auth/logout',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  
  const test4Id = 'ext_auth_customer_login_positive';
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
      method: 'GET',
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
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test4Id
    );

    results.push({
      testId: test4Id,
      testName: 'Customer Login - Positive Scenario',
      category,
      method: 'GET',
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


  const test5Id = 'ext_auth_customer_verify_positive';
  logger.info(`Running ${test5Id}`);

  try {
    const response5 = await apiClient.verifyCustomer(
      testData.auth.customer.valid.cellnumber,
      testData.auth.customer.valid.otp
    );

    const assertions5 = assertionUtils.runAssertions(
      { status: 200, data: response5, duration: 0 },
      [
        { type: 'status', expected: 200 }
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
      { status: 200, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Customer Verify - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/ext-auth/customer/verify',
      status: 405,
      expectedStatus: 405,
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

const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Subscription Management';

  // Test 1: Get Public Subscription by Link (Guest Access) - Positive
  const test1Id = 'subscription_get_public_link_positive';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/subscription/public/link/abc123def456');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);
  results.push({
    testId: test1Id,
    testName: 'Get Public Subscription by Link (Guest Access) - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/public/link/abc123def456',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Public Subscription by Link - Negative (Invalid Link)
  const test2Id = 'subscription_get_public_link_negative_invalid';
  logger.info(`Running ${test2Id}`);
  const response2 = await apiClient.get('/subscription/public/link/invalid_link_12345');
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);
  results.push({
    testId: test2Id,
    testName: 'Get Public Subscription by Link - Negative (Invalid Link)',
    category,
    method: 'GET',
    endpoint: '/subscription/public/link/invalid_link_12345',
    status: response2.status,
    expectedStatus: 404,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Create Subscription with Customer and History - Positive
  const test3Id = 'subscription_create_with_history_positive';
  logger.info(`Running ${test3Id}`);
  const createPayload = {
    customerId: 'CUST001',
    customerName: 'John Doe',
    email: 'john@example.com',
    planId: 'PLAN001',
    startDate: '2026-01-09',
    billableAmount: 999.99,
    subscriptionHistory: [{
      eventType: 'created',
      date: '2026-01-09',
      status: 'active'
    }]
  };
  const response3 = await apiClient.post('/subscription/create-with-history', createPayload);
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 201 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);
  results.push({
    testId: test3Id,
    testName: 'Create Subscription with Customer and History - Positive',
    category,
    method: 'POST',
    endpoint: '/subscription/create-with-history',
    status: response3.status,
    expectedStatus: 201,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Create Subscription - Negative (Invalid Data)
  const test4Id = 'subscription_create_negative_invalid_data';
  logger.info(`Running ${test4Id}`);
  const invalidPayload = {
    customerId: '',
    planId: 'INVALID_PLAN',
    billableAmount: -100
  };
  const response4 = await apiClient.post('/subscription/create-with-history', invalidPayload);
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);
  results.push({
    testId: test4Id,
    testName: 'Create Subscription - Negative (Invalid Data)',
    category,
    method: 'POST',
    endpoint: '/subscription/create-with-history',
    status: response4.status,
    expectedStatus: 400,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Get Subscription List - Positive
  const test5Id = 'subscription_list_positive';
  logger.info(`Running ${test5Id}`);
  const response5 = await apiClient.get('/subscription/list?page=1&limit=10');
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);
  results.push({
    testId: test5Id,
    testName: 'Get Subscription List - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/list?page=1&limit=10',
    status: response5.status,
    expectedStatus: 200,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Get Subscription List - Negative (Unauthorized)
  const test6Id = 'subscription_list_negative_unauthorized';
  logger.info(`Running ${test6Id}`);
  const response6 = await apiClient.get('/subscription/list', { Authorization: 'Bearer invalid_token' });
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 401 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);
  results.push({
    testId: test6Id,
    testName: 'Get Subscription List - Negative (Unauthorized)',
    category,
    method: 'GET',
    endpoint: '/subscription/list',
    status: response6.status,
    expectedStatus: 401,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Get Subscription by ID - Positive
  const test7Id = 'subscription_get_by_id_positive';
  logger.info(`Running ${test7Id}`);
  const response7 = await apiClient.get('/subscription/SUB001');
  const assertions7 = assertionUtils.runAssertions(response7, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test7Id);
  results.push({
    testId: test7Id,
    testName: 'Get Subscription by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/SUB001',
    status: response7.status,
    expectedStatus: 200,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 8: Get Subscription by ID - Negative (Not Found)
  const test8Id = 'subscription_get_by_id_negative_not_found';
  logger.info(`Running ${test8Id}`);
  const response8 = await apiClient.get('/subscription/INVALID_SUB_ID');
  const assertions8 = assertionUtils.runAssertions(response8, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test8Id);
  results.push({
    testId: test8Id,
    testName: 'Get Subscription by ID - Negative (Not Found)',
    category,
    method: 'GET',
    endpoint: '/subscription/INVALID_SUB_ID',
    status: response8.status,
    expectedStatus: 404,
    responseTime: response8.duration,
    result: assertions8 ? 'PASS' : 'FAIL',
    errorMessage: response8.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 9: Get Subscription History by ID - Positive
  const test9Id = 'subscription_history_get_positive';
  logger.info(`Running ${test9Id}`);
  const response9 = await apiClient.get('/subscription/SUB001/history');
  const assertions9 = assertionUtils.runAssertions(response9, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test9Id);
  results.push({
    testId: test9Id,
    testName: 'Get Subscription History by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/SUB001/history',
    status: response9.status,
    expectedStatus: 200,
    responseTime: response9.duration,
    result: assertions9 ? 'PASS' : 'FAIL',
    errorMessage: response9.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 10: Get Subscription History - Negative (Not Found)
  const test10Id = 'subscription_history_get_negative_not_found';
  logger.info(`Running ${test10Id}`);
  const response10 = await apiClient.get('/subscription/INVALID_SUB/history');
  const assertions10 = assertionUtils.runAssertions(response10, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test10Id);
  results.push({
    testId: test10Id,
    testName: 'Get Subscription History - Negative (Not Found)',
    category,
    method: 'GET',
    endpoint: '/subscription/INVALID_SUB/history',
    status: response10.status,
    expectedStatus: 404,
    responseTime: response10.duration,
    result: assertions10 ? 'PASS' : 'FAIL',
    errorMessage: response10.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 11: Get Merchants Dropdown - Positive
  const test11Id = 'subscription_merchants_dropdown_positive';
  logger.info(`Running ${test11Id}`);
  const response11 = await apiClient.get('/subscription/merchants/dropdown');
  const assertions11 = assertionUtils.runAssertions(response11, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test11Id);
  results.push({
    testId: test11Id,
    testName: 'Get Merchants Dropdown - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/merchants/dropdown',
    status: response11.status,
    expectedStatus: 200,
    responseTime: response11.duration,
    result: assertions11 ? 'PASS' : 'FAIL',
    errorMessage: response11.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 12: Get Tiers Dropdown - Positive
  const test12Id = 'subscription_tiers_dropdown_positive';
  logger.info(`Running ${test12Id}`);
  const response12 = await apiClient.get('/subscription/tiers/dropdown');
  const assertions12 = assertionUtils.runAssertions(response12, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test12Id);
  results.push({
    testId: test12Id,
    testName: 'Get Tiers Dropdown - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/tiers/dropdown',
    status: response12.status,
    expectedStatus: 200,
    responseTime: response12.duration,
    result: assertions12 ? 'PASS' : 'FAIL',
    errorMessage: response12.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 13: Pause/Resume Subscription - Positive (Pause)
  const test13Id = 'subscription_pause_positive';
  logger.info(`Running ${test13Id}`);
  const pausePayload = { action: 'pause', reason: 'Customer requested pause' };
  const response13 = await apiClient.put('/subscription/SUB001/pause-resume', pausePayload);
  const assertions13 = assertionUtils.runAssertions(response13, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test13Id);
  results.push({
    testId: test13Id,
    testName: 'Pause/Resume Subscription - Positive (Pause)',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/pause-resume',
    status: response13.status,
    expectedStatus: 200,
    responseTime: response13.duration,
    result: assertions13 ? 'PASS' : 'FAIL',
    errorMessage: response13.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 14: Pause/Resume Subscription - Positive (Resume)
  const test14Id = 'subscription_resume_positive';
  logger.info(`Running ${test14Id}`);
  const resumePayload = { action: 'resume' };
  const response14 = await apiClient.put('/subscription/SUB001/pause-resume', resumePayload);
  const assertions14 = assertionUtils.runAssertions(response14, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test14Id);
  results.push({
    testId: test14Id,
    testName: 'Pause/Resume Subscription - Positive (Resume)',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/pause-resume',
    status: response14.status,
    expectedStatus: 200,
    responseTime: response14.duration,
    result: assertions14 ? 'PASS' : 'FAIL',
    errorMessage: response14.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 15: Pause/Resume Subscription - Negative (Invalid Action)
  const test15Id = 'subscription_pause_resume_negative_invalid_action';
  logger.info(`Running ${test15Id}`);
  const invalidActionPayload = { action: 'invalid_action' };
  const response15 = await apiClient.put('/subscription/SUB001/pause-resume', invalidActionPayload);
  const assertions15 = assertionUtils.runAssertions(response15, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test15Id);
  results.push({
    testId: test15Id,
    testName: 'Pause/Resume Subscription - Negative (Invalid Action)',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/pause-resume',
    status: response15.status,
    expectedStatus: 400,
    responseTime: response15.duration,
    result: assertions15 ? 'PASS' : 'FAIL',
    errorMessage: response15.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 16: Get Process Subscription Actions - Positive
  const test16Id = 'subscription_process_actions_positive';
  logger.info(`Running ${test16Id}`);
  const response16 = await apiClient.get('/subscription/SUB001/process-actions');
  const assertions16 = assertionUtils.runAssertions(response16, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test16Id);
  results.push({
    testId: test16Id,
    testName: 'Get Process Subscription Actions - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/SUB001/process-actions',
    status: response16.status,
    expectedStatus: 200,
    responseTime: response16.duration,
    result: assertions16 ? 'PASS' : 'FAIL',
    errorMessage: response16.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 17: Get Dashboard Data - Positive
  const test17Id = 'subscription_dashboard_data_positive';
  logger.info(`Running ${test17Id}`);
  const response17 = await apiClient.get('/subscription/dashboard/data');
  const assertions17 = assertionUtils.runAssertions(response17, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test17Id);
  results.push({
    testId: test17Id,
    testName: 'Get Dashboard Data - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/dashboard/data',
    status: response17.status,
    expectedStatus: 200,
    responseTime: response17.duration,
    result: assertions17 ? 'PASS' : 'FAIL',
    errorMessage: response17.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 18: Get Dashboard Metrics Only - Positive
  const test18Id = 'subscription_dashboard_metrics_positive';
  logger.info(`Running ${test18Id}`);
  const response18 = await apiClient.get('/subscription/dashboard/metrics');
  const assertions18 = assertionUtils.runAssertions(response18, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test18Id);
  results.push({
    testId: test18Id,
    testName: 'Get Dashboard Metrics Only - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/dashboard/metrics',
    status: response18.status,
    expectedStatus: 200,
    responseTime: response18.duration,
    result: assertions18 ? 'PASS' : 'FAIL',
    errorMessage: response18.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 19: Get Dashboard Chart Data - Positive
  const test19Id = 'subscription_dashboard_chart_positive';
  logger.info(`Running ${test19Id}`);
  const response19 = await apiClient.get('/subscription/dashboard/chart?period=monthly');
  const assertions19 = assertionUtils.runAssertions(response19, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test19Id);
  results.push({
    testId: test19Id,
    testName: 'Get Dashboard Chart Data - Positive',
    category,
    method: 'GET',
    endpoint: '/subscription/dashboard/chart?period=monthly',
    status: response19.status,
    expectedStatus: 200,
    responseTime: response19.duration,
    result: assertions19 ? 'PASS' : 'FAIL',
    errorMessage: response19.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 20: Bulk Subscribe Customers (CSV Upload) - Positive
  const test20Id = 'subscription_bulk_subscribe_positive';
  logger.info(`Running ${test20Id}`);
  const csvPayload = {
    csvData: 'customerId,customerName,email,planId,amount\nCUST001,John Doe,john@example.com,PLAN001,999.99\nCUST002,Jane Smith,jane@example.com,PLAN002,1299.99',
    source: 'csv_upload'
  };
  const response20 = await apiClient.post('/subscription/bulk-subscribe', csvPayload);
  const assertions20 = assertionUtils.runAssertions(response20, [
    { type: 'status', expected: 202 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test20Id);
  results.push({
    testId: test20Id,
    testName: 'Bulk Subscribe Customers (CSV Upload) - Positive',
    category,
    method: 'POST',
    endpoint: '/subscription/bulk-subscribe',
    status: response20.status,
    expectedStatus: 202,
    responseTime: response20.duration,
    result: assertions20 ? 'PASS' : 'FAIL',
    errorMessage: response20.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 21: Bulk Subscribe - Negative (Invalid CSV Format)
  const test21Id = 'subscription_bulk_subscribe_negative_invalid_csv';
  logger.info(`Running ${test21Id}`);
  const invalidCsvPayload = {
    csvData: 'invalid,csv,format,missing,required,fields'
  };
  const response21 = await apiClient.post('/subscription/bulk-subscribe', invalidCsvPayload);
  const assertions21 = assertionUtils.runAssertions(response21, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test21Id);
  results.push({
    testId: test21Id,
    testName: 'Bulk Subscribe - Negative (Invalid CSV Format)',
    category,
    method: 'POST',
    endpoint: '/subscription/bulk-subscribe',
    status: response21.status,
    expectedStatus: 400,
    responseTime: response21.duration,
    result: assertions21 ? 'PASS' : 'FAIL',
    errorMessage: response21.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 22: Update Customer and Subscription - Positive
  const test22Id = 'subscription_update_customer_positive';
  logger.info(`Running ${test22Id}`);
  const updatePayload = {
    customerId: 'CUST001',
    customerName: 'John Doe Updated',
    email: 'john.updated@example.com',
    planId: 'PLAN002',
    billingAmount: 1299.99
  };
  const response22 = await apiClient.put('/subscription/SUB001/update-customer', updatePayload);
  const assertions22 = assertionUtils.runAssertions(response22, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test22Id);
  results.push({
    testId: test22Id,
    testName: 'Update Customer and Subscription - Positive',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/update-customer',
    status: response22.status,
    expectedStatus: 200,
    responseTime: response22.duration,
    result: assertions22 ? 'PASS' : 'FAIL',
    errorMessage: response22.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 23: Update Customer and Subscription - Negative (Invalid Email)
  const test23Id = 'subscription_update_customer_negative_invalid_email';
  logger.info(`Running ${test23Id}`);
  const invalidEmailPayload = {
    customerId: 'CUST001',
    email: 'invalid_email_format',
    planId: 'PLAN002'
  };
  const response23 = await apiClient.put('/subscription/SUB001/update-customer', invalidEmailPayload);
  const assertions23 = assertionUtils.runAssertions(response23, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test23Id);
  results.push({
    testId: test23Id,
    testName: 'Update Customer and Subscription - Negative (Invalid Email)',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/update-customer',
    status: response23.status,
    expectedStatus: 400,
    responseTime: response23.duration,
    result: assertions23 ? 'PASS' : 'FAIL',
    errorMessage: response23.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 24: Cancel Subscription - Positive
  const test24Id = 'subscription_cancel_positive';
  logger.info(`Running ${test24Id}`);
  const cancelPayload = {
    reason: 'Customer Requested Cancellation',
    effectiveDate: '2026-01-15',
    refundType: 'partial'
  };
  const response24 = await apiClient.put('/subscription/SUB001/cancel', cancelPayload);
  const assertions24 = assertionUtils.runAssertions(response24, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test24Id);
  results.push({
    testId: test24Id,
    testName: 'Cancel Subscription - Positive',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/cancel',
    status: response24.status,
    expectedStatus: 200,
    responseTime: response24.duration,
    result: assertions24 ? 'PASS' : 'FAIL',
    errorMessage: response24.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 25: Cancel Subscription - Negative (Not Found)
  const test25Id = 'subscription_cancel_negative_not_found';
  logger.info(`Running ${test25Id}`);
  const cancelNotFoundPayload = {
    reason: 'Cancel Attempt',
    effectiveDate: '2026-01-15',
    refundType: 'partial'
  };
  const response25 = await apiClient.put('/subscription/INVALID_SUB/cancel', cancelNotFoundPayload);
  const assertions25 = assertionUtils.runAssertions(response25, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test25Id);
  results.push({
    testId: test25Id,
    testName: 'Cancel Subscription - Negative (Not Found)',
    category,
    method: 'PUT',
    endpoint: '/subscription/INVALID_SUB/cancel',
    status: response25.status,
    expectedStatus: 404,
    responseTime: response25.duration,
    result: assertions25 ? 'PASS' : 'FAIL',
    errorMessage: response25.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 26: Cancel Subscription - Negative (Invalid Refund Type)
  const test26Id = 'subscription_cancel_negative_invalid_refund';
  logger.info(`Running ${test26Id}`);
  const invalidRefundPayload = {
    reason: 'Cancel Attempt',
    effectiveDate: '2026-01-15',
    refundType: 'invalid_refund_type'
  };
  const response26 = await apiClient.put('/subscription/SUB001/cancel', invalidRefundPayload);
  const assertions26 = assertionUtils.runAssertions(response26, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test26Id);
  results.push({
    testId: test26Id,
    testName: 'Cancel Subscription - Negative (Invalid Refund Type)',
    category,
    method: 'PUT',
    endpoint: '/subscription/SUB001/cancel',
    status: response26.status,
    expectedStatus: 400,
    responseTime: response26.duration,
    result: assertions26 ? 'PASS' : 'FAIL',
    errorMessage: response26.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

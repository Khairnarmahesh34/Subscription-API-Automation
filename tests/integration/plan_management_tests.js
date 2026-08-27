const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Plan Management';

  // Test 1: Get Public Plan by Link - Positive
  const test1Id = 'plan_public_link_positive';
  logger.info(`Running ${test1Id}`);
  const response1 = await apiClient.get('/plans/public/link/test-link');
  const assertions1 = assertionUtils.runAssertions(response1, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test1Id);
  results.push({
    testId: test1Id,
    testName: 'Get Public Plan by Link - Positive',
    category,
    method: 'GET',
    endpoint: '/plans/public/link/test-link',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Get Public Plan by Link - Negative (Invalid Link)
  const test2Id = 'plan_public_link_negative_invalid';
  logger.info(`Running ${test2Id}`);
  const response2 = await apiClient.get('/plans/public/link/invalid-link-xyz');
  const assertions2 = assertionUtils.runAssertions(response2, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test2Id);
  results.push({
    testId: test2Id,
    testName: 'Get Public Plan by Link - Negative (Invalid Link)',
    category,
    method: 'GET',
    endpoint: '/plans/public/link/invalid-link-xyz',
    status: response2.status,
    expectedStatus: 404,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Create Plan with Tiers and Frequencies (Active) - Positive
  const test3Id = 'plan_create_with_tiers_positive';
  logger.info(`Running ${test3Id}`);
  const createPlanPayload = {
    name: 'Premium Plan',
    description: 'Premium subscription plan with multiple tiers',
    status: 'active',
    tiers: [
      { tierName: 'Silver', price: 9.99, features: ['Feature1', 'Feature2'] },
      { tierName: 'Gold', price: 19.99, features: ['Feature1', 'Feature2', 'Feature3'] }
    ],
    frequencies: ['monthly', 'yearly'],
    currency: 'USD'
  };
  const response3 = await apiClient.post('/plans', createPlanPayload);
  const assertions3 = assertionUtils.runAssertions(response3, [
    { type: 'status', expected: 201 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test3Id);
  results.push({
    testId: test3Id,
    testName: 'Create Plan with Tiers and Frequencies (Active) - Positive',
    category,
    method: 'POST',
    endpoint: '/plans',
    status: response3.status,
    expectedStatus: 201,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Create Plan with Tiers - Negative (Invalid Data)
  const test4Id = 'plan_create_with_tiers_negative_invalid';
  logger.info(`Running ${test4Id}`);
  const invalidCreatePayload = {
    name: '',
    description: 'Invalid plan',
    tiers: [],
    frequencies: []
  };
  const response4 = await apiClient.post('/plans', invalidCreatePayload);
  const assertions4 = assertionUtils.runAssertions(response4, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test4Id);
  results.push({
    testId: test4Id,
    testName: 'Create Plan with Tiers - Negative (Invalid Data)',
    category,
    method: 'POST',
    endpoint: '/plans',
    status: response4.status,
    expectedStatus: 400,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Create Plan as Draft - Positive
  const test5Id = 'plan_create_draft_positive';
  logger.info(`Running ${test5Id}`);
  const draftPlanPayload = {
    name: 'Draft Plan',
    description: 'Plan created as draft for later activation',
    status: 'draft',
    tiers: [{ tierName: 'Basic', price: 4.99, features: ['Feature1'] }],
    frequencies: ['monthly']
  };
  const response5 = await apiClient.post('/plans', draftPlanPayload);
  const assertions5 = assertionUtils.runAssertions(response5, [
    { type: 'status', expected: 201 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test5Id);
  results.push({
    testId: test5Id,
    testName: 'Create Plan as Draft - Positive',
    category,
    method: 'POST',
    endpoint: '/plans',
    status: response5.status,
    expectedStatus: 201,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Create Plan as Draft - Negative (Missing Required Fields)
  const test6Id = 'plan_create_draft_negative_missing_fields';
  logger.info(`Running ${test6Id}`);
  const incompleteDraftPayload = {
    name: 'Incomplete Draft'
  };
  const response6 = await apiClient.post('/plans', incompleteDraftPayload);
  const assertions6 = assertionUtils.runAssertions(response6, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test6Id);
  results.push({
    testId: test6Id,
    testName: 'Create Plan as Draft - Negative (Missing Required Fields)',
    category,
    method: 'POST',
    endpoint: '/plans',
    status: response6.status,
    expectedStatus: 400,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Get Plan by ID - Positive
  const test7Id = 'plan_get_by_id_positive';
  logger.info(`Running ${test7Id}`);
  const response7 = await apiClient.get('/plans/PLAN001');
  const assertions7 = assertionUtils.runAssertions(response7, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test7Id);
  results.push({
    testId: test7Id,
    testName: 'Get Plan by ID - Positive',
    category,
    method: 'GET',
    endpoint: '/plans/PLAN001',
    status: response7.status,
    expectedStatus: 200,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 8: Get Plan by ID - Negative (Not Found)
  const test8Id = 'plan_get_by_id_negative_not_found';
  logger.info(`Running ${test8Id}`);
  const response8 = await apiClient.get('/plans/INVALID_PLAN_ID');
  const assertions8 = assertionUtils.runAssertions(response8, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test8Id);
  results.push({
    testId: test8Id,
    testName: 'Get Plan by ID - Negative (Not Found)',
    category,
    method: 'GET',
    endpoint: '/plans/INVALID_PLAN_ID',
    status: response8.status,
    expectedStatus: 404,
    responseTime: response8.duration,
    result: assertions8 ? 'PASS' : 'FAIL',
    errorMessage: response8.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 9: Get All Plans - Positive
  const test9Id = 'plan_get_all_positive';
  logger.info(`Running ${test9Id}`);
  const response9 = await apiClient.get('/plans');
  const assertions9 = assertionUtils.runAssertions(response9, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test9Id);
  results.push({
    testId: test9Id,
    testName: 'Get All Plans - Positive',
    category,
    method: 'GET',
    endpoint: '/plans',
    status: response9.status,
    expectedStatus: 200,
    responseTime: response9.duration,
    result: assertions9 ? 'PASS' : 'FAIL',
    errorMessage: response9.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 10: Get All Plans - Negative (Unauthorized)
  const test10Id = 'plan_get_all_negative_unauthorized';
  logger.info(`Running ${test10Id}`);
  const response10 = await apiClient.get('/plans', { Authorization: 'Bearer invalid_token' });
  const assertions10 = assertionUtils.runAssertions(response10, [
    { type: 'status', expected: 401 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test10Id);
  results.push({
    testId: test10Id,
    testName: 'Get All Plans - Negative (Unauthorized)',
    category,
    method: 'GET',
    endpoint: '/plans',
    status: response10.status,
    expectedStatus: 401,
    responseTime: response10.duration,
    result: assertions10 ? 'PASS' : 'FAIL',
    errorMessage: response10.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 11: Get Plans - Minimal Data (Performance Optimized)
  const test11Id = 'plan_get_minimal_data_positive';
  logger.info(`Running ${test11Id}`);
  const response11 = await apiClient.get('/plans?fields=id,name,status');
  const assertions11 = assertionUtils.runAssertions(response11, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test11Id);
  results.push({
    testId: test11Id,
    testName: 'Get Plans - Minimal Data (Performance Optimized)',
    category,
    method: 'GET',
    endpoint: '/plans?fields=id,name,status',
    status: response11.status,
    expectedStatus: 200,
    responseTime: response11.duration,
    result: assertions11 ? 'PASS' : 'FAIL',
    errorMessage: response11.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 12: Get Plans - Basic Info Only (Fastest)
  const test12Id = 'plan_get_basic_info_positive';
  logger.info(`Running ${test12Id}`);
  const response12 = await apiClient.get('/plans?dataLevel=basic');
  const assertions12 = assertionUtils.runAssertions(response12, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test12Id);
  results.push({
    testId: test12Id,
    testName: 'Get Plans - Basic Info Only (Fastest)',
    category,
    method: 'GET',
    endpoint: '/plans?dataLevel=basic',
    status: response12.status,
    expectedStatus: 200,
    responseTime: response12.duration,
    result: assertions12 ? 'PASS' : 'FAIL',
    errorMessage: response12.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 13: Get Plans - Pricing Info Only
  const test13Id = 'plan_get_pricing_info_positive';
  logger.info(`Running ${test13Id}`);
  const response13 = await apiClient.get('/plans?dataLevel=pricing');
  const assertions13 = assertionUtils.runAssertions(response13, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test13Id);
  results.push({
    testId: test13Id,
    testName: 'Get Plans - Pricing Info Only',
    category,
    method: 'GET',
    endpoint: '/plans?dataLevel=pricing',
    status: response13.status,
    expectedStatus: 200,
    responseTime: response13.duration,
    result: assertions13 ? 'PASS' : 'FAIL',
    errorMessage: response13.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 14: Get Plans - Clean Data (No Audit Fields)
  const test14Id = 'plan_get_clean_data_positive';
  logger.info(`Running ${test14Id}`);
  const response14 = await apiClient.get('/plans?cleanData=true');
  const assertions14 = assertionUtils.runAssertions(response14, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test14Id);
  results.push({
    testId: test14Id,
    testName: 'Get Plans - Clean Data (No Audit Fields)',
    category,
    method: 'GET',
    endpoint: '/plans?cleanData=true',
    status: response14.status,
    expectedStatus: 200,
    responseTime: response14.duration,
    result: assertions14 ? 'PASS' : 'FAIL',
    errorMessage: response14.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 15: Get Plans with Advanced Filtering (POST)
  const test15Id = 'plan_get_advanced_filter_positive';
  logger.info(`Running ${test15Id}`);
  const filterPayload = {
    filters: {
      status: 'active',
      minPrice: 0,
      maxPrice: 100,
      currency: 'USD'
    },
    sort: { field: 'name', order: 'asc' },
    pagination: { page: 1, limit: 10 }
  };
  const response15 = await apiClient.post('/plans/search', filterPayload);
  const assertions15 = assertionUtils.runAssertions(response15, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test15Id);
  results.push({
    testId: test15Id,
    testName: 'Get Plans with Advanced Filtering (POST)',
    category,
    method: 'POST',
    endpoint: '/plans/search',
    status: response15.status,
    expectedStatus: 200,
    responseTime: response15.duration,
    result: assertions15 ? 'PASS' : 'FAIL',
    errorMessage: response15.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 16: Get Plans with Advanced Filtering - Negative (Invalid Filter)
  const test16Id = 'plan_get_advanced_filter_negative_invalid';
  logger.info(`Running ${test16Id}`);
  const invalidFilterPayload = {
    filters: {
      status: 'invalid_status',
      minPrice: -100
    }
  };
  const response16 = await apiClient.post('/plans/search', invalidFilterPayload);
  const assertions16 = assertionUtils.runAssertions(response16, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test16Id);
  results.push({
    testId: test16Id,
    testName: 'Get Plans with Advanced Filtering - Negative (Invalid Filter)',
    category,
    method: 'POST',
    endpoint: '/plans/search',
    status: response16.status,
    expectedStatus: 400,
    responseTime: response16.duration,
    result: assertions16 ? 'PASS' : 'FAIL',
    errorMessage: response16.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 17: Update Plan with Tiers and Frequencies - Positive
  const test17Id = 'plan_update_tiers_positive';
  logger.info(`Running ${test17Id}`);
  const updatePlanPayload = {
    name: 'Updated Premium Plan',
    description: 'Updated plan with new tiers',
    tiers: [
      { tierName: 'Silver', price: 11.99, features: ['Feature1', 'Feature2', 'Feature4'] },
      { tierName: 'Gold', price: 21.99, features: ['Feature1', 'Feature2', 'Feature3', 'Feature4'] },
      { tierName: 'Platinum', price: 49.99, features: ['All Features'] }
    ],
    frequencies: ['monthly', 'quarterly', 'yearly']
  };
  const response17 = await apiClient.put('/plans/PLAN001', updatePlanPayload);
  const assertions17 = assertionUtils.runAssertions(response17, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test17Id);
  results.push({
    testId: test17Id,
    testName: 'Update Plan with Tiers and Frequencies - Positive',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001',
    status: response17.status,
    expectedStatus: 200,
    responseTime: response17.duration,
    result: assertions17 ? 'PASS' : 'FAIL',
    errorMessage: response17.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 18: Update Plan - Negative (Not Found)
  const test18Id = 'plan_update_negative_not_found';
  logger.info(`Running ${test18Id}`);
  const updateNotFoundPayload = { name: 'Updated Plan' };
  const response18 = await apiClient.put('/plans/INVALID_PLAN', updateNotFoundPayload);
  const assertions18 = assertionUtils.runAssertions(response18, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test18Id);
  results.push({
    testId: test18Id,
    testName: 'Update Plan - Negative (Not Found)',
    category,
    method: 'PUT',
    endpoint: '/plans/INVALID_PLAN',
    status: response18.status,
    expectedStatus: 404,
    responseTime: response18.duration,
    result: assertions18 ? 'PASS' : 'FAIL',
    errorMessage: response18.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 19: Delete Plan - Positive
  const test19Id = 'plan_delete_positive';
  logger.info(`Running ${test19Id}`);
  const response19 = await apiClient.delete('/plans/PLAN001');
  const assertions19 = assertionUtils.runAssertions(response19, [
    { type: 'status', expected: 204 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test19Id);
  results.push({
    testId: test19Id,
    testName: 'Delete Plan - Positive',
    category,
    method: 'DELETE',
    endpoint: '/plans/PLAN001',
    status: response19.status,
    expectedStatus: 204,
    responseTime: response19.duration,
    result: assertions19 ? 'PASS' : 'FAIL',
    errorMessage: response19.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 20: Delete Plan - Negative (Not Found)
  const test20Id = 'plan_delete_negative_not_found';
  logger.info(`Running ${test20Id}`);
  const response20 = await apiClient.delete('/plans/INVALID_PLAN');
  const assertions20 = assertionUtils.runAssertions(response20, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test20Id);
  results.push({
    testId: test20Id,
    testName: 'Delete Plan - Negative (Not Found)',
    category,
    method: 'DELETE',
    endpoint: '/plans/INVALID_PLAN',
    status: response20.status,
    expectedStatus: 404,
    responseTime: response20.duration,
    result: assertions20 ? 'PASS' : 'FAIL',
    errorMessage: response20.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 21: Update Plan Status to Active - Positive
  const test21Id = 'plan_status_active_positive';
  logger.info(`Running ${test21Id}`);
  const activeStatusPayload = { status: 'active' };
  const response21 = await apiClient.put('/plans/PLAN001/status', activeStatusPayload);
  const assertions21 = assertionUtils.runAssertions(response21, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test21Id);
  results.push({
    testId: test21Id,
    testName: 'Update Plan Status to Active - Positive',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001/status',
    status: response21.status,
    expectedStatus: 200,
    responseTime: response21.duration,
    result: assertions21 ? 'PASS' : 'FAIL',
    errorMessage: response21.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 22: Update Plan Status to Draft - Positive
  const test22Id = 'plan_status_draft_positive';
  logger.info(`Running ${test22Id}`);
  const draftStatusPayload = { status: 'draft' };
  const response22 = await apiClient.put('/plans/PLAN001/status', draftStatusPayload);
  const assertions22 = assertionUtils.runAssertions(response22, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test22Id);
  results.push({
    testId: test22Id,
    testName: 'Update Plan Status to Draft - Positive',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001/status',
    status: response22.status,
    expectedStatus: 200,
    responseTime: response22.duration,
    result: assertions22 ? 'PASS' : 'FAIL',
    errorMessage: response22.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 23: Update Plan Status to Archived - Positive
  const test23Id = 'plan_status_archived_positive';
  logger.info(`Running ${test23Id}`);
  const archivedStatusPayload = { status: 'archived' };
  const response23 = await apiClient.put('/plans/PLAN001/status', archivedStatusPayload);
  const assertions23 = assertionUtils.runAssertions(response23, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test23Id);
  results.push({
    testId: test23Id,
    testName: 'Update Plan Status to Archived - Positive',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001/status',
    status: response23.status,
    expectedStatus: 200,
    responseTime: response23.duration,
    result: assertions23 ? 'PASS' : 'FAIL',
    errorMessage: response23.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 24: Update Plan Status - Negative (Invalid Status)
  const test24Id = 'plan_status_negative_invalid_status';
  logger.info(`Running ${test24Id}`);
  const invalidStatusPayload = { status: 'invalid_status_value' };
  const response24 = await apiClient.put('/plans/PLAN001/status', invalidStatusPayload);
  const assertions24 = assertionUtils.runAssertions(response24, [
    { type: 'status', expected: 400 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test24Id);
  results.push({
    testId: test24Id,
    testName: 'Update Plan Status - Negative (Invalid Status)',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001/status',
    status: response24.status,
    expectedStatus: 400,
    responseTime: response24.duration,
    result: assertions24 ? 'PASS' : 'FAIL',
    errorMessage: response24.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 25: Update Plan Archive Status - Positive
  const test25Id = 'plan_archive_status_positive';
  logger.info(`Running ${test25Id}`);
  const archivePayload = { isArchived: true, archiveReason: 'Plan superseded by new version' };
  const response25 = await apiClient.put('/plans/PLAN001/archive', archivePayload);
  const assertions25 = assertionUtils.runAssertions(response25, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test25Id);
  results.push({
    testId: test25Id,
    testName: 'Update Plan Archive Status - Positive',
    category,
    method: 'PUT',
    endpoint: '/plans/PLAN001/archive',
    status: response25.status,
    expectedStatus: 200,
    responseTime: response25.duration,
    result: assertions25 ? 'PASS' : 'FAIL',
    errorMessage: response25.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 26: Update Plan Archive Status - Negative (Not Found)
  const test26Id = 'plan_archive_status_negative_not_found';
  logger.info(`Running ${test26Id}`);
  const archiveNotFoundPayload = { isArchived: true };
  const response26 = await apiClient.put('/plans/INVALID_PLAN/archive', archiveNotFoundPayload);
  const assertions26 = assertionUtils.runAssertions(response26, [
    { type: 'status', expected: 404 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test26Id);
  results.push({
    testId: test26Id,
    testName: 'Update Plan Archive Status - Negative (Not Found)',
    category,
    method: 'PUT',
    endpoint: '/plans/INVALID_PLAN/archive',
    status: response26.status,
    expectedStatus: 404,
    responseTime: response26.duration,
    result: assertions26 ? 'PASS' : 'FAIL',
    errorMessage: response26.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 27: Get Plans for Dropdown - Positive
  const test27Id = 'plan_dropdown_get_positive';
  logger.info(`Running ${test27Id}`);
  const response27 = await apiClient.get('/plans/dropdown');
  const assertions27 = assertionUtils.runAssertions(response27, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test27Id);
  results.push({
    testId: test27Id,
    testName: 'Get Plans for Dropdown - Positive',
    category,
    method: 'GET',
    endpoint: '/plans/dropdown',
    status: response27.status,
    expectedStatus: 200,
    responseTime: response27.duration,
    result: assertions27 ? 'PASS' : 'FAIL',
    errorMessage: response27.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 28: Get Plans for Dropdown - Search Example
  const test28Id = 'plan_dropdown_search_positive';
  logger.info(`Running ${test28Id}`);
  const response28 = await apiClient.get('/plans/dropdown?search=premium');
  const assertions28 = assertionUtils.runAssertions(response28, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test28Id);
  results.push({
    testId: test28Id,
    testName: 'Get Plans for Dropdown - Search Example',
    category,
    method: 'GET',
    endpoint: '/plans/dropdown?search=premium',
    status: response28.status,
    expectedStatus: 200,
    responseTime: response28.duration,
    result: assertions28 ? 'PASS' : 'FAIL',
    errorMessage: response28.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 29: Get Plans for Dropdown - Large Dataset Example
  const test29Id = 'plan_dropdown_large_dataset_positive';
  logger.info(`Running ${test29Id}`);
  const response29 = await apiClient.get('/plans/dropdown?limit=1000');
  const assertions29 = assertionUtils.runAssertions(response29, [
    { type: 'status', expected: 200 },
    { type: 'responseTime', max: config.responseTimeThreshold }
  ], test29Id);
  results.push({
    testId: test29Id,
    testName: 'Get Plans for Dropdown - Large Dataset Example',
    category,
    method: 'GET',
    endpoint: '/plans/dropdown?limit=1000',
    status: response29.status,
    expectedStatus: 200,
    responseTime: response29.duration,
    result: assertions29 ? 'PASS' : 'FAIL',
    errorMessage: response29.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

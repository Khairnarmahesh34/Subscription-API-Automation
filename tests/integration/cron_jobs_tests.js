const logger = require('../../utils/logger');
const config = require('../../config/config');
const testData = require('../test-data/subscription_data');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Cron Jobs Management';

  // Test 1: Get All Cron Jobs - Positive
  const test1Id = 'cron_jobs_get_all_positive';
  logger.info(`Running ${test1Id}`);

  try {
    const response1 = await apiClient.get('/cron-jobs');

    const assertions1 = assertionUtils.runAssertions(response1, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test1Id);

    results.push({
      testId: test1Id,
      testName: 'Get All Cron Jobs - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test1Id
    );

    results.push({
      testId: test1Id,
      testName: 'Get All Cron Jobs - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 2: Get Cron Job by ID - Positive
  const test2Id = 'cron_jobs_get_by_id_positive';
  logger.info(`Running ${test2Id}`);

  try {
    const response2 = await apiClient.get('/cron-jobs/1');

    const assertions2 = assertionUtils.runAssertions(response2, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'id', exists: true },
      { type: 'body', path: 'name', exists: true },
      { type: 'body', path: 'status', exists: true }
    ], test2Id);

    results.push({
      testId: test2Id,
      testName: 'Get Cron Job by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs/1',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test2Id
    );

    results.push({
      testId: test2Id,
      testName: 'Get Cron Job by ID - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs/1',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 3: Get Scheduler Status - Positive
  const test3Id = 'cron_jobs_scheduler_status_positive';
  logger.info(`Running ${test3Id}`);

  try {
    const response3 = await apiClient.get('/cron-jobs/scheduler/status');

    const assertions3 = assertionUtils.runAssertions(response3, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'status', exists: true },
      { type: 'body', path: 'isRunning', exists: true }
    ], test3Id);

    results.push({
      testId: test3Id,
      testName: 'Get Scheduler Status - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs/scheduler/status',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test3Id
    );

    results.push({
      testId: test3Id,
      testName: 'Get Scheduler Status - Positive Scenario',
      category,
      method: 'GET',
      endpoint: '/cron-jobs/scheduler/status',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 4: Pause Cron Job - Positive
  const test4Id = 'cron_jobs_pause_positive';
  logger.info(`Running ${test4Id}`);

  try {
    const response4 = await apiClient.post('/cron-jobs/1/pause');

    const assertions4 = assertionUtils.runAssertions(response4, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'message', exists: true },
      { type: 'body', path: 'jobId', expected: '1' }
    ], test4Id);

    results.push({
      testId: test4Id,
      testName: 'Pause Cron Job - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/cron-jobs/1/pause',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test4Id
    );

    results.push({
      testId: test4Id,
      testName: 'Pause Cron Job - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/cron-jobs/1/pause',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 5: Resume Cron Job - Positive
  const test5Id = 'cron_jobs_resume_positive';
  logger.info(`Running ${test5Id}`);

  try {
    const response5 = await apiClient.post('/cron-jobs/1/resume');

    const assertions5 = assertionUtils.runAssertions(response5, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'message', exists: true },
      { type: 'body', path: 'jobId', expected: '1' }
    ], test5Id);

    results.push({
      testId: test5Id,
      testName: 'Resume Cron Job - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/cron-jobs/1/resume',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test5Id
    );

    results.push({
      testId: test5Id,
      testName: 'Resume Cron Job - Positive Scenario',
      category,
      method: 'POST',
      endpoint: '/cron-jobs/1/resume',
      status: 500,
      expectedStatus: 200,
      responseTime: 0,
      result: 'FAIL',
      errorMessage: error.message,
      assertionResults: assertionUtils.getResults()
    });
    assertionUtils.clearResults();
  }

  // Test 6: Remove Cron Job - Positive
  const test6Id = 'cron_jobs_delete_positive';
  logger.info(`Running ${test6Id}`);

  try {
    const response6 = await apiClient.delete('/cron-jobs/1');

    const assertions6 = assertionUtils.runAssertions(response6, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'message', exists: true }
    ], test6Id);

    results.push({
      testId: test6Id,
      testName: 'Remove Cron Job - Positive Scenario',
      category,
      method: 'DELETE',
      endpoint: '/cron-jobs/1',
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
      { status: 500, data: {}, duration: 0 },
      [{ type: 'status', expected: 200 }],
      test6Id
    );

    results.push({
      testId: test6Id,
      testName: 'Remove Cron Job - Positive Scenario',
      category,
      method: 'DELETE',
      endpoint: '/cron-jobs/1',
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

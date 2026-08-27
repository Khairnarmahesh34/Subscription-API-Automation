const logger = require('../../utils/logger');
const config = require('../../config/config');

async function run(apiClient, assertionUtils) {
  const results = [];
  const category = 'Health & Monitoring';

  // Test 1: Basic Health Check
  const test1Id = 'health_basic';
  logger.info(`Running ${test1Id}`);

  const response1 = await apiClient.get('/health/');
  let assertions1;

  if (response1.success) {
    assertions1 = assertionUtils.runAssertions({
      status: response1.status,
      data: response1.data,
      duration: response1.duration,
      headers: response1.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'status', expected: 'healthy' }
    ], test1Id);
  } else {
    // API call failed, but we still create a failed assertion result
    assertions1 = false;
    assertionUtils.runAssertions({
      status: response1.status,
      data: {},
      duration: response1.duration,
      headers: {}
    }, [
      { type: 'status', expected: 200 }
    ], test1Id);
  }

  results.push({
    testId: test1Id,
    testName: 'Basic Health Check',
    category,
    method: 'GET',
    endpoint: '/health/',
    status: response1.status,
    expectedStatus: 200,
    responseTime: response1.duration,
    result: assertions1 ? 'PASS' : 'FAIL',
    errorMessage: response1.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 2: Detailed Health Check
  const test2Id = 'health_detailed';
  logger.info(`Running ${test2Id}`);

  const response2 = await apiClient.get('/health/detailed');
  let assertions2;

  if (response2.success) {
    assertions2 = assertionUtils.runAssertions({
      status: response2.status,
      data: response2.data,
      duration: response2.duration,
      headers: response2.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold }
    ], test2Id);
  } else {
    assertions2 = false;
    assertionUtils.runAssertions({
      status: response2.status,
      data: {},
      duration: response2.duration,
      headers: {}
    }, [
      { type: 'status', expected: 422 }
    ], test2Id);
  }

  results.push({
    testId: test2Id,
    testName: 'Detailed Health Check',
    category,
    method: 'GET',
    endpoint: '/health/detailed',
    status: response2.status,
    expectedStatus: 200,
    responseTime: response2.duration,
    result: assertions2 ? 'PASS' : 'FAIL',
    errorMessage: response2.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 3: Readiness Check
  const test3Id = 'health_readiness';
  logger.info(`Running ${test3Id}`);

  const response3 = await apiClient.get('/health/ready');
  let assertions3;

  if (response3.success) {
    assertions3 = assertionUtils.runAssertions({
      status: response3.status,
      data: response3.data,
      duration: response3.duration,
      headers: response3.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'ready', expected: true }
    ], test3Id);
  } else {
    assertions3 = false;
    assertionUtils.runAssertions({
      status: response3.status,
      data: {},
      duration: response3.duration,
      headers: {}
    }, [
      { type: 'status', expected: 200 }
    ], test3Id);
  }

  results.push({
    testId: test3Id,
    testName: 'Readiness Check',
    category,
    method: 'GET',
    endpoint: '/health/ready',
    status: response3.status,
    expectedStatus: 200,
    responseTime: response3.duration,
    result: assertions3 ? 'PASS' : 'FAIL',
    errorMessage: response3.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 4: Liveness Check
  const test4Id = 'health_liveness';
  logger.info(`Running ${test4Id}`);

  const response4 = await apiClient.get('/health/live');
  let assertions4;

  if (response4.success) {
    assertions4 = assertionUtils.runAssertions({
      status: response4.status,
      data: response4.data,
      duration: response4.duration,
      headers: response4.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'alive', expected: true }
    ], test4Id);
  } else {
    assertions4 = false;
    assertionUtils.runAssertions({
      status: response4.status,
      data: {},
      duration: response4.duration,
      headers: {}
    }, [
      { type: 'status', expected: 200 }
    ], test4Id);
  }

  results.push({
    testId: test4Id,
    testName: 'Liveness Check',
    category,
    method: 'GET',
    endpoint: '/health/live',
    status: response4.status,
    expectedStatus: 200,
    responseTime: response4.duration,
    result: assertions4 ? 'PASS' : 'FAIL',
    errorMessage: response4.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 5: Prometheus Metrics
  const test5Id = 'health_metrics_prometheus';
  logger.info(`Running ${test5Id}`);

  const response5 = await apiClient.get('/metrics');
  let assertions5;

  if (response5.success) {
    assertions5 = assertionUtils.runAssertions({
      status: response5.status,
      data: response5.data,
      duration: response5.duration,
      headers: response5.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'header', name: 'content-type', expected: 'text/plain' },
      { type: 'bodyContains', expected: '# HELP' }
    ], test5Id);
  } else {
    assertions5 = false;
    assertionUtils.runAssertions({
      status: response5.status,
      data: '',
      duration: response5.duration,
      headers: response5.headers
    }, [
      { type: 'status', expected: 200 }
    ], test5Id);
  }

  results.push({
    testId: test5Id,
    testName: 'Prometheus Metrics',
    category,
    method: 'GET',
    endpoint: '/metrics',
    status: response5.status,
    expectedStatus: 200,
    responseTime: response5.duration,
    result: assertions5 ? 'PASS' : 'FAIL',
    errorMessage: response5.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 6: Application Metrics (JSON)
  const test6Id = 'health_metrics_json';
  logger.info(`Running ${test6Id}`);

  const response6 = await apiClient.get('/metrics/json');
  let assertions6;

  if (response6.success) {
    assertions6 = assertionUtils.runAssertions({
      status: response6.status,
      data: response6.data,
      duration: response6.duration,
      headers: response6.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'header', name: 'content-type', expected: 'application/json' },
      { type: 'body', path: 'uptime', exists: true },
      { type: 'body', path: 'memory', exists: true }
    ], test6Id);
  } else {
    assertions6 = false;
    assertionUtils.runAssertions({
      status: response6.status,
      data: {},
      duration: response6.duration,
      headers: response6.headers
    }, [
      { type: 'status', expected: 200 }
    ], test6Id);
  }

  results.push({
    testId: test6Id,
    testName: 'Application Metrics (JSON)',
    category,
    method: 'GET',
    endpoint: '/metrics/json',
    status: response6.status,
    expectedStatus: 200,
    responseTime: response6.duration,
    result: assertions6 ? 'PASS' : 'FAIL',
    errorMessage: response6.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  // Test 7: Metrics Health Check
  const test7Id = 'health_metrics_health';
  logger.info(`Running ${test7Id}`);

  const response7 = await apiClient.get('/metrics/health');
  let assertions7;

  if (response7.success) {
    assertions7 = assertionUtils.runAssertions({
      status: response7.status,
      data: response7.data,
      duration: response7.duration,
      headers: response7.headers
    }, [
      { type: 'status', expected: 200 },
      { type: 'responseTime', max: config.responseTimeThreshold },
      { type: 'body', path: 'metrics_healthy', expected: true }
    ], test7Id);
  } else {
    assertions7 = false;
    assertionUtils.runAssertions({
      status: response7.status,
      data: {},
      duration: response7.duration,
      headers: {}
    }, [
      { type: 'status', expected: 200 }
    ], test7Id);
  }

  results.push({
    testId: test7Id,
    testName: 'Metrics Health Check',
    category,
    method: 'GET',
    endpoint: '/metrics/health',
    status: response7.status,
    expectedStatus: 200,
    responseTime: response7.duration,
    result: assertions7 ? 'PASS' : 'FAIL',
    errorMessage: response7.error || '',
    assertionResults: assertionUtils.getResults()
  });
  assertionUtils.clearResults();

  logger.info(`${category} tests completed`, { totalTests: results.length });
  return results;
}

module.exports = { run };

const ejs = require('ejs');
const fs = require('fs').promises;
const path = require('path');
const config = require('../config/config');
const logger = require('../utils/logger');

class HtmlReporter {
  constructor() {
    this.testResults = [];
    this.assertionResults = [];
    this.categorySummary = {};
  }

  addTestResult(testResult) {
    this.testResults.push({
      ...testResult,
      timestamp: new Date().toISOString()
    });


    if (!this.categorySummary[testResult.category]) {
      this.categorySummary[testResult.category] = {
        total: 0,
        passed: 0,
        failed: 0,
        responseTimes: []
      };
    }

    this.categorySummary[testResult.category].total++;
    if (testResult.result === 'PASS') {
      this.categorySummary[testResult.category].passed++;
    } else {
      this.categorySummary[testResult.category].failed++;
    }

    if (testResult.responseTime) {
      this.categorySummary[testResult.category].responseTimes.push(testResult.responseTime);
    }
  }

  addAssertionResult(assertionResult) {
    this.assertionResults.push(assertionResult);
  }

  calculateSummary() {
    const totalTests = this.testResults.length;
    const passedTests = this.testResults.filter(r => r.result === 'PASS').length;
    const failedTests = totalTests - passedTests;
    const totalAssertions = this.assertionResults.length;
    const passedAssertions = this.assertionResults.filter(r => r.passed).length;
    const failedAssertions = totalAssertions - passedAssertions;

    const avgResponseTime = this.testResults
      .filter(r => r.responseTime)
      .reduce((sum, r) => sum + r.responseTime, 0) / this.testResults.filter(r => r.responseTime).length;

    return {
      totalTests,
      passedTests,
      failedTests,
      totalAssertions,
      passedAssertions,
      failedAssertions,
      successRate: totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(2) : 0,
      assertionSuccessRate: totalAssertions > 0 ? ((passedAssertions / totalAssertions) * 100).toFixed(2) : 0,
      avgResponseTime: avgResponseTime.toFixed(2),
      executionTime: this.calculateExecutionTime(),
      categories: Object.keys(this.categorySummary).map(category => ({
        name: category,
        ...this.categorySummary[category],
        successRate: ((this.categorySummary[category].passed / this.categorySummary[category].total) * 100).toFixed(2),
        avgResponseTime: (this.categorySummary[category].responseTimes.reduce((a, b) => a + b, 0) / this.categorySummary[category].responseTimes.length).toFixed(2)
      }))
    };
  }

  calculateExecutionTime() {
    if (this.testResults.length === 0) return 0;
    const startTime = new Date(this.testResults[0].timestamp);
    const endTime = new Date(this.testResults[this.testResults.length - 1].timestamp);
    return (endTime - startTime) / 1000; // in seconds
  }

  async generate() {
    const summary = this.calculateSummary();

    const template = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sadad Subscription API Test Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f5f5f5;
            color: #333;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 1.1em;
            opacity: 0.9;
        }

        .summary-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .summary-card {
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            text-align: center;
        }

        .summary-card h3 {
            color: #666;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
        }

        .summary-card .value {
            font-size: 2em;
            font-weight: bold;
            margin-bottom: 5px;
        }

        .summary-card .pass { color: #28a745; }
        .summary-card .fail { color: #dc3545; }
        .summary-card .warn { color: #ffc107; }
        .summary-card .info { color: #17a2b8; }

        .charts-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
        }

        .chart-card {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .chart-card h3 {
            margin-bottom: 15px;
            color: #333;
        }

        .progress-bar {
            width: 100%;
            height: 20px;
            background-color: #e9ecef;
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 10px;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #28a745, #20c997);
            transition: width 0.3s ease;
        }

        .category-summary {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 30px;
        }

        .category-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        .category-table th,
        .category-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }

        .category-table th {
            background-color: #f8f9fa;
            font-weight: 600;
            color: #495057;
        }

        .details-section {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 30px;
        }

        .details-section h3 {
            margin-bottom: 20px;
            color: #333;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }

        .test-table {
            width: 100%;
            border-collapse: collapse;
        }

        .test-table th,
        .test-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }

        .test-table th {
            background-color: #f8f9fa;
            font-weight: 600;
            color: #495057;
        }

        .status-badge {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8em;
            font-weight: bold;
        }

        .status-pass {
            background-color: #d4edda;
            color: #155724;
        }

        .status-fail {
            background-color: #f8d7da;
            color: #721c24;
        }

        .method-badge {
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 0.7em;
            font-weight: bold;
            color: white;
        }

        .method-GET { background-color: #28a745; }
        .method-POST { background-color: #007bff; }
        .method-PUT { background-color: #ffc107; color: #000; }
        .method-DELETE { background-color: #dc3545; }

        .response-time {
            font-weight: bold;
        }

        .response-time.fast { color: #28a745; }
        .response-time.medium { color: #ffc107; }
        .response-time.slow { color: #dc3545; }

        .footer {
            text-align: center;
            padding: 20px;
            color: #666;
            font-size: 0.9em;
        }

        .timestamp {
            color: #999;
            font-size: 0.8em;
        }

        @media (max-width: 768px) {
            .charts-container {
                grid-template-columns: 1fr;
            }

            .summary-grid {
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            }

            .header h1 {
                font-size: 2em;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Sadad Subscription API Test Report</h1>
            <p>Comprehensive Enterprise API Testing Results</p>
            <div class="timestamp">Generated on: <%= new Date().toLocaleString() %></div>
        </div>

        <div class="summary-grid">
            <div class="summary-card">
                <h3>Total Tests</h3>
                <div class="value"><%= summary.totalTests %></div>
            </div>
            <div class="summary-card">
                <h3>Passed Tests</h3>
                <div class="value pass"><%= summary.passedTests %></div>
            </div>
            <div class="summary-card">
                <h3>Failed Tests</h3>
                <div class="value fail"><%= summary.failedTests %></div>
            </div>
            <div class="summary-card">
                <h3>Success Rate</h3>
                <div class="value <%= summary.successRate >= 90 ? 'pass' : summary.successRate >= 70 ? 'warn' : 'fail' %>"><%= summary.successRate %>%</div>
            </div>
            <div class="summary-card">
                <h3>Total Assertions</h3>
                <div class="value"><%= summary.totalAssertions %></div>
            </div>
            <div class="summary-card">
                <h3>Assertion Success</h3>
                <div class="value <%= summary.assertionSuccessRate >= 90 ? 'pass' : summary.assertionSuccessRate >= 70 ? 'warn' : 'fail' %>"><%= summary.assertionSuccessRate %>%</div>
            </div>
            <div class="summary-card">
                <h3>Avg Response Time</h3>
                <div class="value info"><%= summary.avgResponseTime %>ms</div>
            </div>
            <div class="summary-card">
                <h3>Execution Time</h3>
                <div class="value info"><%= summary.executionTime %>s</div>
            </div>
        </div>

        <div class="charts-container">
            <div class="chart-card">
                <h3>Test Results Distribution</h3>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: <%= summary.successRate %>%"></div>
                </div>
                <div>Pass: <%= summary.passedTests %> | Fail: <%= summary.failedTests %></div>
            </div>
            <div class="chart-card">
                <h3>Assertion Results Distribution</h3>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: <%= summary.assertionSuccessRate %>%"></div>
                </div>
                <div>Pass: <%= summary.passedAssertions %> | Fail: <%= summary.failedAssertions %></div>
            </div>
        </div>

        <div class="category-summary">
            <h3>Category-wise Summary</h3>
            <table class="category-table">
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Total</th>
                        <th>Passed</th>
                        <th>Failed</th>
                        <th>Success Rate</th>
                        <th>Avg Response Time</th>
                    </tr>
                </thead>
                <tbody>
                    <% summary.categories.forEach(category => { %>
                    <tr>
                        <td><%= category.name %></td>
                        <td><%= category.total %></td>
                        <td class="pass"><%= category.passed %></td>
                        <td class="fail"><%= category.failed %></td>
                        <td class="<%= category.successRate >= 90 ? 'pass' : category.successRate >= 70 ? 'warn' : 'fail' %>"><%= category.successRate %>%</td>
                        <td><%= category.avgResponseTime %>ms</td>
                    </tr>
                    <% }); %>
                </tbody>
            </table>
        </div>

        <div class="details-section">
            <h3>Test Details</h3>
            <table class="test-table">
                <thead>
                    <tr>
                        <th>Test Name</th>
                        <th>Category</th>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Status</th>
                        <th>Expected</th>
                        <th>Response Time</th>
                        <th>Result</th>
                    </tr>
                </thead>
                <tbody>
                    <% testResults.forEach(result => { %>
                    <tr>
                        <td><%= result.testName %></td>
                        <td><%= result.category %></td>
                        <td><span class="method-badge method-<%= result.method %>"><%= result.method %></span></td>
                        <td><%= result.endpoint %></td>
                        <td><%= result.status %></td>
                        <td><%= result.expectedStatus %></td>
                        <td class="response-time <%= result.responseTime < 1000 ? 'fast' : result.responseTime < 3000 ? 'medium' : 'slow' %>"><%= result.responseTime %>ms</td>
                        <td><span class="status-badge status-<%= (result.result || 'UNKNOWN').toLowerCase() %>"><%= result.result || 'UNKNOWN' %></span></td>
                    </tr>
                    <% }); %>
                </tbody>
            </table>
        </div>

        <div class="details-section">
            <h3>Failed Tests & Errors</h3>
            <% const failedTests = testResults.filter(r => r.result === 'FAIL'); %>
            <% if (failedTests.length === 0) { %>
                <p style="color: #28a745; font-weight: bold;">🎉 All tests passed! No failures to report.</p>
            <% } else { %>
                <table class="test-table">
                    <thead>
                        <tr>
                            <th>Test Name</th>
                            <th>Endpoint</th>
                            <th>Error Message</th>
                        </tr>
                    </thead>
                    <tbody>
                        <% failedTests.forEach(result => { %>
                        <tr>
                            <td><%= result.testName %></td>
                            <td><%= result.endpoint %></td>
                            <td style="color: #dc3545;"><%= result.errorMessage %></td>
                        </tr>
                        <% }); %>
                    </tbody>
                </table>
            <% } %>
        </div>
    </div>

    <div class="footer">
        <p>Report generated by Sadad Subscription API Automation Framework</p>
        <p>Enterprise Testing Solution | Version 1.0</p>
    </div>
</body>
</html>
    `;

    const html = ejs.render(template, {
      summary,
      testResults: this.testResults,
      assertionResults: this.assertionResults
    });

    const filePath = path.resolve(config.htmlReportPath);
    try {
      await fs.writeFile(filePath, html);
      logger.info('HTML report generated successfully', { path: filePath });
      return filePath;
    } catch (error) {
      logger.error('Failed to generate HTML report', { error: error.message, path: filePath });
      throw error;
    }
  }
}

module.exports = HtmlReporter;
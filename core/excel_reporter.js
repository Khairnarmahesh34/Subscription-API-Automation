const ExcelJS = require('exceljs');
const path = require('path');
const config = require('../config/config');
const logger = require('../utils/logger');

class ExcelReporter {
  constructor() {
    this.workbook = new ExcelJS.Workbook();
    this.summarySheet = this.workbook.addWorksheet('Test Summary');
    this.detailsSheet = this.workbook.addWorksheet('Test Details');
    this.assertionsSheet = this.workbook.addWorksheet('Assertions');
    this.setupSheets();
  }

  setupSheets() {
   
    this.summarySheet.columns = [
      { header: 'Category', key: 'category', width: 20 },
      { header: 'Total Tests', key: 'total', width: 12 },
      { header: 'Passed', key: 'passed', width: 10 },
      { header: 'Failed', key: 'failed', width: 10 },
      { header: 'Success Rate %', key: 'successRate', width: 15 },
      { header: 'Avg Response Time (ms)', key: 'avgResponseTime', width: 20 }
    ];

    
    this.detailsSheet.columns = [
      { header: 'Test ID', key: 'testId', width: 20 },
      { header: 'Test Name', key: 'testName', width: 30 },
      { header: 'Category', key: 'category', width: 20 },
      { header: 'Method', key: 'method', width: 10 },
      { header: 'Endpoint', key: 'endpoint', width: 40 },
      { header: 'Status', key: 'status', width: 10 },
      { header: 'Expected Status', key: 'expectedStatus', width: 15 },
      { header: 'Response Time (ms)', key: 'responseTime', width: 18 },
      { header: 'Result', key: 'result', width: 10 },
      { header: 'Error Message', key: 'errorMessage', width: 50 },
      { header: 'Executed At', key: 'executedAt', width: 20 }
    ];

    
    this.assertionsSheet.columns = [
      { header: 'Test ID', key: 'testId', width: 20 },
      { header: 'Test Name', key: 'testName', width: 30 },
      { header: 'Assertion Type', key: 'assertionType', width: 15 },
      { header: 'Path/Field', key: 'path', width: 20 },
      { header: 'Expected', key: 'expected', width: 25 },
      { header: 'Actual', key: 'actual', width: 25 },
      { header: 'Result', key: 'result', width: 10 },
      { header: 'Message', key: 'message', width: 50 }
    ];

    
    [this.summarySheet, this.detailsSheet, this.assertionsSheet].forEach(sheet => {
      sheet.getRow(1).font = { bold: true };
      sheet.getRow(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4472C4' }
      };
      sheet.getRow(1).font = { color: { argb: 'FFFFFFFF' }, bold: true };
    });
  }

  addTestResult(testResult) {
   
    this.detailsSheet.addRow({
      testId: testResult.testId,
      testName: testResult.testName,
      category: testResult.category,
      method: testResult.method,
      endpoint: testResult.endpoint,
      status: testResult.status,
      expectedStatus: testResult.expectedStatus,
      responseTime: testResult.responseTime,
      result: testResult.result,
      errorMessage: testResult.errorMessage || '',
      executedAt: new Date().toISOString()
    });

    
    const lastRow = this.detailsSheet.lastRow;
    if (testResult.result === 'PASS') {
      lastRow.getCell('result').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF92D050' }
      };
    } else {
      lastRow.getCell('result').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFF0000' }
      };
    }
  }

  addAssertionResult(testId, testName, assertionResult) {
    this.assertionsSheet.addRow({
      testId,
      testName,
      assertionType: assertionResult.type,
      path: assertionResult.path || assertionResult.header || '',
      expected: assertionResult.expected,
      actual: assertionResult.actual,
      result: assertionResult.passed ? 'PASS' : 'FAIL',
      message: assertionResult.message
    });


    const lastRow = this.assertionsSheet.lastRow;
    if (assertionResult.passed) {
      lastRow.getCell('result').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF92D050' }
      };
    } else {
      lastRow.getCell('result').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFF0000' }
      };
    }
  }

  addCategorySummary(category, results) {
    const total = results.length;
    const passed = results.filter(r => r.result === 'PASS').length;
    const failed = total - passed;
    const avgResponseTime = results.reduce((sum, r) => sum + (r.responseTime || 0), 0) / total;

    this.summarySheet.addRow({
      category,
      total,
      passed,
      failed,
      successRate: total > 0 ? ((passed / total) * 100).toFixed(2) : 0,
      avgResponseTime: avgResponseTime.toFixed(2)
    });

    
    const lastRow = this.summarySheet.lastRow;
    const successRate = parseFloat(lastRow.getCell('successRate').value);
    if (successRate >= 90) {
      lastRow.getCell('successRate').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF92D050' }
      };
    } else if (successRate >= 70) {
      lastRow.getCell('successRate').fill = {
        type: 'pattern',
        pattern: 'FFFFC000' }
      ;
    } else {
      lastRow.getCell('successRate').fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFF0000' }
      };
    }
  }

  async save() {
    const filePath = path.resolve(config.excelReportPath);
    try {
      await this.workbook.xlsx.writeFile(filePath);
      logger.info('Excel report saved successfully', { path: filePath });
      return filePath;
    } catch (error) {
      logger.error('Failed to save Excel report', { error: error.message, path: filePath });
      throw error;
    }
  }

  generateCharts() {
    
    const chartsSheet = this.workbook.addWorksheet('Charts');

    
    const summaryData = [];
    this.summarySheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) {
        summaryData.push({
          category: row.getCell(1).value,
          passed: parseInt(row.getCell(3).value),
          failed: parseInt(row.getCell(4).value)
        });
      }
    });

    
    chartsSheet.addRow(['Category', 'Passed', 'Failed']);
    summaryData.forEach(data => {
      chartsSheet.addRow([data.category, data.passed, data.failed]);
    });
  }
}

module.exports = ExcelReporter;

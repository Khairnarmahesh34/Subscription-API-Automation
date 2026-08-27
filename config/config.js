const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  baseUrl: process.env.BASE_URL || 'http://localhost:8000/api',
  devBaseUrl: process.env.DEV_BASE_URL || 'https://sd.secretdemo.com/subscription/api',
  timeout: parseInt(process.env.TIMEOUT) || 30000,
  responseTimeThreshold: parseInt(process.env.RESPONSE_TIME_THRESHOLD) || 5000,
  authProvider: process.env.AUTH_PROVIDER || 'sadad',
  sadadCredentials: {
    username: process.env.SADAD_USERNAME,
    password: process.env.SADAD_PASSWORD
  },
  customerCredentials: {
    mobile: process.env.CUSTOMER_MOBILE,
    otp: process.env.CUSTOMER_OTP
  },
  logLevel: process.env.LOG_LEVEL || 'info',
  logFile: process.env.LOG_FILE || 'logs/test_execution.log',
  testDataPath: process.env.TEST_DATA_PATH || 'modules/test-data',
  excelReportPath: process.env.EXCEL_REPORT_PATH || 'reports/excelsheet/test_results.xlsx',
  htmlReportPath: process.env.HTML_REPORT_PATH || 'reports/html/test_report.html'
    ,
    ai: {
      model: process.env.AI_MODEL || 'claude-haiku-4.5',
      enableClaudeHaikuForAllClients: (typeof process.env.ENABLE_CLAUDE_HAIKU_FOR_ALL_CLIENTS !== 'undefined') ?
        process.env.ENABLE_CLAUDE_HAIKU_FOR_ALL_CLIENTS === 'true' : true
    }
};
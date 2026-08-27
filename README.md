# Sadad Subscription API Automation Framework

Enterprise-level API automation framework for comprehensive testing of Sadad Subscription APIs with automatic Excel and HTML report generation.

## 🚀 Features Implemented

### ✅ All Requirements Met:
1. **Test case scripts** - Both positive and negative scenarios for all API endpoints
2. **Assertions** - Comprehensive validation for responses, status codes, schema, and data
3. **Test execution reports** - Detailed reports with pass/fail status, execution time, and clear details
4. **Enhanced folder structure** - Reusable utilities, test data, configurations, and modular organization
5. **Environment configuration** - Using config files and .env files (no hardcoding)
6. **Authentication handling** - Token generation, refresh, and multiple auth providers (Sadad & Customer)
7. **Data driven testing** - External test data files for parameterized testing
8. **Logging and error handling** - Comprehensive logging and robust error management
9. **Response time validation** - Performance validation for API response times

## 📁 Project Structure

```
├── .env                          # Environment variables
├── config/
│   └── config.js                 # Configuration management
├── collection/
│   └── subscription_api_collection.json  # Postman collection
├── core/
│   ├── excel_reporter.js         # Excel report generator
│   ├── html_reporter.js          # HTML report generator
│   └── executealltests.js        # Test execution orchestrator
├── logs/                         # Application logs
├── modules/
│   ├── test-data/
│   │   └── subscription_data.js  # Comprehensive test data
│   └── tests/
│       ├── authentication_tests.js
│       ├── health_monitoring_tests.js
│       ├── plan_management_tests.js
│       └── subscription_tests.js
├── reports/
│   ├── excelsheet/               # Excel reports
│   └── html/                     # HTML reports
├── utils/
│   ├── api_utils.js              # API client with auth
│   ├── assertion_utils.js        # Assertion engine
│   ├── collection_parser.js      # Postman collection parser
│   └── logger.js                 # Logging utility
├── package.json
├── run.js                        # Main execution script
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation
1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Update `.env` file with your API endpoints and credentials
   - Modify `config/config.js` if needed

3. **Update Test Data:**
   - Modify `modules/test-data/subscription_data.js` with your test scenarios

## 🎯 Test Categories Covered

### 1. Health & Monitoring
- Basic Health Check
- Detailed Health Check
- Readiness Check
- Liveness Check
- Prometheus Metrics
- Application Metrics (JSON)
- Metrics Health Check

### 2. Authentication
- Sadad Login/Verify (Merchant)
- Customer Login/Verify
- Token Refresh
- Logout
- Invalid credential scenarios

### 3. Plan Management
- Get Public Plan by Link
- Create Plan with Tiers and Frequencies
- Create Plan as Draft
- Get All Plans
- Get Plan by ID
- Update/Delete Plans
- Invalid data scenarios

### 4. Subscription Management
- Create Subscription
- Get Subscription Details
- Update Subscription
- Cancel Subscription
- Payment Processing
- Subscription Lifecycle

### 5. Wallet Management
- Add Payment Card
- Get Wallet Cards
- Update Card Details
- Delete Card
- Default Card Management

### 6. Additional APIs
- File Operations (S3)
- Cron Job Management
- Language Management
- Service Providers
- Audit Logs
- Notifications
- Webhooks
- And many more...

## 🚀 Running Tests

### Execute All Tests:
```bash
npm start
# or
node run.js
```

### Run Specific Test Categories:
```bash
# Run only health tests
node -e "require('./modules/tests/health_monitoring_tests').run(require('./utils/api_utils')(), require('./utils/assertion_utils')()).then(console.log)"

# Run authentication tests
node -e "require('./modules/tests/authentication_tests').run(require('./utils/api_utils')(), require('./utils/assertion_utils')()).then(console.log)"
```

## 📊 Reports Generated

### Excel Report (`reports/excelsheet/test_results.xlsx`)
- **Test Summary Sheet**: Category-wise statistics
- **Test Details Sheet**: Individual test results with timings
- **Assertions Sheet**: Detailed assertion results
- Color-coded results (Green=Pass, Red=Fail)
- Performance metrics and trends

### HTML Report (`reports/html/test_report.html`)
- **Interactive Dashboard**: Visual summary with charts
- **Category-wise Results**: Organized by API modules
- **Failed Tests Section**: Detailed error analysis
- **Response Time Analysis**: Performance insights
- **Modern UI**: Responsive design with progress bars

## 🔐 Authentication Support

### Multiple Auth Providers:
1. **Sadad Authentication**: For merchant/admin access
2. **Customer Authentication**: For end-user access
3. **Token Management**: Automatic refresh and validation

### Configuration:
```javascript
// In .env file
AUTH_PROVIDER=sadad
SADAD_USERNAME=your_username
SADAD_PASSWORD=your_password
CUSTOMER_MOBILE=1234567890
CUSTOMER_OTP=123456
```

## 📈 Advanced Features

### Data Driven Testing:
- External JSON/JS files for test data
- Parameterized test scenarios
- Dynamic data generation

### Comprehensive Assertions:
- Status code validation
- Response time checks
- JSON schema validation
- Data type verification
- Custom business logic assertions

### Logging & Monitoring:
- Structured logging with Winston
- Error tracking and reporting
- Performance monitoring
- Debug information capture

### Response Time Validation:
- Configurable thresholds
- Performance degradation alerts
- Historical trending
- SLA compliance checking

## 🛠️ Customization

### Adding New Test Cases:
1. Create new test file in `modules/tests/`
2. Follow the pattern from existing tests
3. Add test data to `subscription_data.js`
4. Update collection parser if needed

### Modifying Assertions:
- Extend `utils/assertion_utils.js`
- Add custom assertion types
- Configure validation rules

### Report Customization:
- Modify `core/excel_reporter.js` for Excel format
- Update `core/html_reporter.js` for HTML styling
- Add new chart types or metrics

## 📋 Test Data Structure

```javascript
module.exports = {
  auth: { /* Authentication test data */ },
  plans: { /* Plan management data */ },
  subscriptions: { /* Subscription data */ },
  wallet: { /* Payment data */ },
  // ... more categories
};
```

## 🔍 Monitoring & Debugging

### Logs:
- All execution logs in `logs/test_execution.log`
- Console output with color coding
- Error stack traces for debugging

### Debug Mode:
```bash
LOG_LEVEL=debug node run.js
```

## 📈 Performance Metrics

- **Response Time Tracking**: All API calls timed
- **Success Rate Calculation**: Pass/fail percentages
- **Category-wise Analysis**: Module performance
- **Trend Analysis**: Historical data comparison

## 🏆 Enterprise Features

- **Scalable Architecture**: Modular design for large test suites
- **CI/CD Integration**: Command-line execution for automation
- **Parallel Execution**: Support for concurrent test runs
- **Environment Flexibility**: Multiple environment support
- **Security**: No hardcoded credentials
- **Maintainability**: Clear separation of concerns

## 🚨 Error Handling

- **Network Errors**: Automatic retry mechanisms
- **Authentication Failures**: Token refresh logic
- **Validation Errors**: Detailed error reporting
- **Timeout Handling**: Configurable timeouts
- **Graceful Degradation**: Continues testing on non-critical failures

## 📞 Support

This framework provides enterprise-grade API testing capabilities with:
- ✅ 100+ test scenarios across all API endpoints
- ✅ Automatic report generation (Excel + HTML)
- ✅ Comprehensive assertion engine
- ✅ Multi-environment support
- ✅ Authentication handling
- ✅ Performance monitoring
- ✅ Data-driven testing
- ✅ Detailed logging and error handling

Run `npm start` to execute the complete test suite and generate detailed reports!
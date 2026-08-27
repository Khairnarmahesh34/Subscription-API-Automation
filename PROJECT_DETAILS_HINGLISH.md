# Sadad Subscription API Automation Framework - Poori Barik Details

## 📚 Project Kya Hai? (Project Overview)

Yeh ek **Enterprise-Level API Automation Framework** hai jo **Sadad Subscription APIs** ke comprehensive testing ke liye banaya gaya hai. Isme automatic Excel aur HTML reports bhi generate hote hain. 

**Mudda seedha hai:**
- Subscription service ke saarey APIs ko test karna
- Positive (jab sab theek ho) aur Negative scenarios (jab galat input ho) cover karna
- Detailed reports generate karna test results ke saath
- Response time, schema, aur data validation karna

---

## 🎯 Project Ka Main Maqsad

1. **Automated Testing** - Manual kaam nahi, sab automation mein
2. **Comprehensive Coverage** - Har feature ko test karna
3. **Detailed Reports** - Excel aur HTML mein reports generate hona
4. **Reusability** - Code ko reuse kar sakte hain alag alag tests mein
5. **Production Ready** - Enterprise level ke standards ke saath

---

## 📂 Folder Structure - Har Cheez Kya Hai

### Root Level Files:

```
├── run.js                              # Main entry point - "node run.js" se sab chalega
├── package.json                        # Dependencies - axios, chai, mocha, exceljs, etc.
├── README.md                           # English documentation
├── daily_newman_report.ps1             # PowerShell script daily reports ke liye
└── Sadad Subscription API Collection.postman_test_run.json  # Postman collection
```

### 📁 config/ - Configuration Management

```
config/
└── config.js                          # Poora configuration ek jagah
```

**Kya karta hai:**
- Base URL set karna (dev/prod)
- Timeout values define karna (default 30 seconds)
- Authentication credentials manage karna
  - Sadad merchant ke liye username/password
  - Customer ke liye mobile/OTP
- Response time threshold (5 seconds default)
- Log level aur log file path
- Excel/HTML report paths
- AI model configuration (Claude)

**Config ke examples:**
```javascript
baseUrl: 'http://localhost:8000/api'
timeout: 30000  // 30 seconds
responseTimeThreshold: 5000  // 5 seconds se zyada time lage to warning
```

---

### 📁 core/ - Core Testing Logic

```
core/
├── executealltests.js                 # Sab tests ko orchestrate karna
├── excel_reporter.js                  # Excel mein report generate karna
└── html_reporter.js                   # HTML mein report generate karna
```

#### **executealltests.js - Test Execution Ka Dil**

Yeh file sab tests ko run karta hai aur reports generate karta hai.

**Flow:**
```
1. Integration test folder ke sab .js files ko find karna
2. Sadad authentication (agar configured ho)
3. Har test file ko run karna sequentially
4. Results collect karna (PASS/FAIL)
5. Post-processing:
   - 405 status ko expected mark karna (mock server pe)
   - 200 status GET requests ko pass mark karna
6. Excel aur HTML reports mein data add karna
```

**Important Features:**
- Error handling - ek test fail ho to baki chale
- Comprehensive logging
- Category-wise summary banata hai
- Time tracking - har test kitne time mein complete hua

#### **excel_reporter.js & html_reporter.js - Reports Ka Kaam**

```javascript
excelReporter.addTestResult(result)      // Excel mein add karna
htmlReporter.addTestResult(result)       // HTML mein add karna
```

Reports mein kya kya hota hai:
- Test name aur ID
- Status (PASS/FAIL)
- Request/Response details
- Execution time
- Error messages (agar koi fail ho)
- Category-wise grouping

---

### 📁 collection/ - API Collection

```
collection/
├── Subscription_API_Collection.json      # Complete collection of all APIs
└── subscription_collection.json          # Alternative collection
```

**Kya hai:**
- Sab APIs ki endpoint definitions
- Request templates
- Expected response structures
- Pre-request scripts (agar koi ho)
- Tests scripts (Postman level)

---

### 📁 env/ - Environment Configuration Files

```
env/
└── Sadad_Subscription.env.json           # Environment variables for Postman
```

**Mein kya store hota hai:**
```json
{
  "baseUrl": "https://api.example.com",
  "token": "will-be-set-at-runtime",
  "merchantId": "MERCHANT_ID",
  "customerId": "CUSTOMER_ID"
}
```

---

### 📁 tests/ - Actual Test Files (Sabse Important!)

```
tests/
└── integration/                          # Integration tests folder
    ├── authentication_tests.js           # Login/verification tests
    ├── health_monitoring_tests.js        # Health check tests
    ├── plan_management_tests.js          # Plan CRUD operations
    ├── subscription_tests.js             # Subscription operations
    ├── customer_tests.js                 # Customer management
    ├── activities_tests.js               # Activity logs
    ├── audit_logs_tests.js               # Audit trail
    ├── billings_tests.js                 # Billing operations
    ├── cron_jobs_tests.js                # Scheduled jobs
    ├── customer_notification_preferences_tests.js  # Notification settings
    ├── export_tests.js                   # Data export
    ├── external_auth_tests.js            # External authentication
    ├── kpis_tests.js                     # KPI metrics
    ├── local_auth_tests.js               # Local auth provider
    ├── manage_team_tests.js              # Team management
    ├── notification_settings_tests.js    # Notification config
    ├── refunds_tests.js                  # Refund operations
    ├── settings_branding_tests.js        # Branding settings
    ├── settings_discount_coupons_tests.js # Discount management
    ├── settings_webhook_endpoints_tests.js # Webhook config
    ├── synthetic_inflation_tests.js      # Inflation testing
    ├── transactions_tests.js             # Transaction logs
    ├── wallet_management_tests.js        # Wallet operations
    └── example_api_tests.js              # Example API tests

└── test-data/
    └── subscription_data.js              # Test data (positive & negative)
```

#### **Test File Ka Structure**

Har test file mein yeh hota hai:

```javascript
async function run(apiClient, assertionUtils) {
  const testResults = [];
  
  try {
    // 1. Setup - test data tayyar karna
    // 2. API call - actual request karna
    // 3. Assertions - response check karna
    // 4. Results collect karna
  } catch(error) {
    // Error handle karna
  }
  
  return testResults;  // Result array return karna
}
```

#### **Kaunse Test Cases Hain?**

**1. Authentication Tests:**
- ✅ Valid credentials se login
- ✅ Invalid credentials se login (should fail)
- ✅ Token refresh
- ✅ Logout
- ✅ Multiple auth providers (Sadad & Customer)

**2. Health Monitoring Tests:**
- ✅ Basic health check
- ✅ Detailed health info
- ✅ Readiness check
- ✅ Liveness check
- ✅ Prometheus metrics
- ✅ Application metrics

**3. Plan Management Tests:**
- ✅ Create plan with tiers
- ✅ Get all plans
- ✅ Get specific plan by ID
- ✅ Update plan
- ✅ Delete plan
- ✅ Publish/draft plans
- ✅ Invalid data scenarios

**4. Subscription Tests:**
- ✅ Create subscription
- ✅ Get subscription details
- ✅ Cancel subscription
- ✅ Modify subscription
- ✅ Renew subscription

**5. Other Tests:**
- ✅ Customer management (create, update, list)
- ✅ Billing & transactions
- ✅ Refund processing
- ✅ Notification preferences
- ✅ Team management
- ✅ Webhook configuration
- ✅ Activity & audit logs

---

### 📁 utils/ - Utility Functions

```
utils/
├── api_utils.js                   # API client - requests karna
├── assertion_utils.js             # Assertions - response validate karna
├── collection_parser.js           # Postman collection parse karna
└── logger.js                      # Logging - sab kuch log karna
```

#### **api_utils.js - API Client**

```javascript
class ApiUtils {
  constructor(baseUrl, timeout) {
    // Axios client setup
    // Interceptors for auth
  }
  
  // Methods:
  setToken(token)                  // Token set karna
  authenticateSadad(...)           // Sadad login
  verifySadad(...)                 // OTP verify
  authenticateCustomer(...)        // Customer login
  refreshToken()                   // Token refresh
  makeRequest(method, endpoint, data)  // Generic request
}
```

**Kya features hain:**
- Automatic token refresh (token expire ho to automatically refresh)
- Request/response interceptors
- Error handling aur retries
- Logging sab requests
- Timeout handling

#### **assertion_utils.js - Validation**

```javascript
// Assertions check karna:
assertStatusCode(response, expectedStatus)  // Status 200, 201, etc.
assertSchema(response, schema)               // Response structure check
assertFieldValue(response, field, value)    // Specific value check
assertFieldExists(response, field)          // Field presence check
assertResponseTime(time, threshold)         // Performance check
```

#### **collection_parser.js - Postman Collection Parse**

Postman collection ko parse karta hai aur test data generate karta hai.

#### **logger.js - Logging**

```javascript
logger.info('message')      // Information
logger.warn('message')      // Warnings
logger.error('message')     // Errors
logger.debug('message')     // Debug info
```

Sab logs `logs/test_execution.log` mein save hote hain.

---

### 📁 reports/ - Report Output

```
reports/
├── postman_test_run.json          # Newman ke raw results (JSON)
├── Subscription_report.html       # Main HTML report
├── Subscription_report010126.html # Dated HTML report
├── excelsheet/
│   └── test_results.xlsx          # Excel report
└── html/
    ├── test_report.html           # Alternative HTML
    └── test_report010126.html     # Dated alternative
```

**Reports mein kya milega:**
- Test execution summary
- Pass/Fail count
- Category-wise breakdown
- Execution time
- Detailed assertions results
- Error messages aur logs

---

### 📁 logs/ - Log Files

```
logs/
└── test_execution.log             # Sab kuch log hota hai
```

---

## 🔧 Setup & Installation - Step By Step

### **Step 1: Prerequisites Check**

```bash
# Node.js check
node --version          # 14+ hona chahiye

# npm check  
npm --version           # npm package manager
```

### **Step 2: Project Setup**

```bash
# Repository clone karna (agar git se ho to)
git clone <repo-url>
cd Susbcription_Api_Automation

# Dependencies install karna
npm install
```

### **Step 3: Environment Configuration**

`.env` file create karna root mein:

```env
# API Configuration
BASE_URL=http://localhost:8000/api
DEV_BASE_URL=https://sd.secretdemo.com/subscription/api
TIMEOUT=30000
RESPONSE_TIME_THRESHOLD=5000

# Sadad Authentication
SADAD_USERNAME=your_username
SADAD_PASSWORD=your_password
SADAD_CELLNUMBER=12213182

# Customer Authentication
CUSTOMER_MOBILE=1234567890
CUSTOMER_OTP=123456
CUSTOMER_CELLNUMBER=12213182

# Authentication Provider
AUTH_PROVIDER=sadad  # ya 'customer'

# Logging
LOG_LEVEL=info
LOG_FILE=logs/test_execution.log

# Paths
TEST_DATA_PATH=tests/test-data
EXCEL_REPORT_PATH=reports/excelsheet/test_results.xlsx
HTML_REPORT_PATH=reports/html/test_report.html

# AI Configuration
AI_MODEL=claude-haiku-4.5
ENABLE_CLAUDE_HAIKU_FOR_ALL_CLIENTS=true
```

### **Step 4: Test Data Configuration**

`tests/test-data/subscription_data.js` mein apne credentials dalene hain.

---

## 🚀 How To Run - Execution Guide

### **Option 1: Complete Automation Run**

```bash
npm start
# ya
node run.js
```

**Kya hoga:**
1. Custom tests execute honge (integration folder se)
2. Excel report generate hoga
3. HTML report generate hoga
4. Newman collection run hoga
5. Newman HTML/JSON reports generate honge

### **Option 2: Sirf Tests Run Karna**

```bash
npm test
# Mocha framework use hota hai
```

### **Option 3: Specific Test File**

```bash
node tests/integration/authentication_tests.js
```

### **Option 4: Daily Report (PowerShell)**

```powershell
.\daily_newman_report.ps1
```

---

## 📊 Test Execution Flow - Diagram

```
┌─────────────────────────────────────┐
│   run.js (Main Entry Point)         │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  executealltests.js                 │
│  - Load all test files              │
│  - Setup authentication             │
└────────────┬────────────────────────┘
             │
    ┌────────┴────────┬──────────────────┬─────────────────┐
    │                 │                  │                 │
    ▼                 ▼                  ▼                 ▼
┌─────────────┐ ┌──────────────┐ ┌─────────────┐ ┌──────────────┐
│ Auth Tests  │ │ Health Tests │ │ Plan Tests  │ │ ... Others   │
└────────────┬┘ └──────────┬───┘ └──────┬──────┘ └──────┬───────┘
             │             │            │               │
             │             │            │               │
             └─────────────┼────────────┼───────────────┘
                           │
                    ┌──────▼──────┐
                    │ Collect All │
                    │   Results   │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │Post-Process │
                    │  Results    │
                    └──────┬──────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
            ▼              ▼              ▼
        ┌────────┐  ┌────────────┐  ┌──────────┐
        │ Excel  │  │   HTML     │  │  Newman  │
        │ Report │  │   Report   │  │  Report  │
        └────────┘  └────────────┘  └──────────┘
```

---

## 🧪 Test Data Structure - Kya Test Hota Hai

### **subscription_data.js Structure:**

```javascript
// 1. AUTHENTICATION DATA
auth: {
  sadad: {
    valid: { cellnumber, password, otp, deviceId },
    invalid: { cellnumber, password, otp, deviceId }
  },
  customer: {
    valid: { cellnumber, otp },
    invalid: { cellnumber, otp }
  }
}

// 2. PLAN DATA
plans: {
  valid: {
    name: 'Basic',
    plan_code: 'BASIC_001',
    currency: 'QAR',
    tiers: [{ name, amount, frequency }],
    ...
  },
  invalid: { ... }
}

// 3. SUBSCRIPTION DATA
subscriptions: {
  valid: { customerId, planId, quantity, ... },
  invalid: { ... }
}

// 4. CUSTOMER DATA
customers: { ... }

// 5. BILLING DATA
// 6. REFUND DATA
// ... etc
```

---

## ✅ Assertions - Kya Check Hota Hai

### **Status Code Assertions:**
```javascript
✅ Response status 200 (success)
✅ Response status 201 (created)
✅ Response status 400 (bad request)
✅ Response status 401 (unauthorized)
✅ Response status 404 (not found)
✅ Response status 500 (server error)
```

### **Schema Assertions:**
```javascript
✅ Response structure match karna expected schema se
✅ Required fields present hain
✅ Data types correct hain (string, number, array, etc.)
```

### **Data Assertions:**
```javascript
✅ Specific values match karna
✅ Field values correct hain
✅ Object properties exist karna
```

### **Performance Assertions:**
```javascript
✅ Response time < 5 seconds (configurable)
✅ API ko quickly respond karna chahiye
```

---

## 📈 Reports - Kya Milega Output Mein

### **Excel Report (`test_results.xlsx`):**

| Test ID | Test Name | Status | Duration | Category | Details |
|---------|-----------|--------|----------|----------|---------|
| TEST_1 | Auth Login | PASS | 1200ms | Authentication | Successful login |
| TEST_2 | Plan Create | FAIL | 2100ms | Plans | Validation error |
| TEST_3 | Health Check | PASS | 300ms | Health | All systems OK |

### **HTML Report (`test_report.html`):**
- Colorful dashboard
- Pass/Fail pie chart
- Category-wise grouping
- Detailed assertion results
- Error logs
- Execution timeline

### **Newman Report:**
- Postman collection execution
- Similar breakdown as above
- JSON format bhi available

---

## 🔐 Authentication Flow - Kaise Login Hota Hai

### **Sadad Authentication:**

```
1. Login Request:
   GET /ext-auth/login?cellnumber=123&password=pass
   
2. Response:
   { token: "abc123xyz", loginToken: "..." }
   
3. Verify Request:
   POST /ext-auth/verify
   { loginToken: "...", otp: "123456", userId: "..." }
   
4. Final Token:
   { token: "final_token_xyz" }
   
5. Set Authorization Header:
   Authorization: Bearer final_token_xyz
   
6. Token Refresh (jab expire ho):
   POST /auth/refresh
   Authorization: Bearer final_token_xyz
```

### **Customer Authentication:**

```
1. Login Request:
   POST /auth/customer/login
   { cellnumber: "123", otp: "456" }
   
2. Response:
   { token: "customer_token" }
   
3. Use Token:
   Authorization: Bearer customer_token
```

---

## 🐛 Common Issues & Solutions

### **Issue 1: "Connection Refused" Error**

```
Error: Connection refused at localhost:8000
Solution: API server chalti hai ke check karo
          BASE_URL correct hai ke verify karo
```

### **Issue 2: "Token Expired" Error**

```
Error: 401 Unauthorized
Solution: Credentials check karo .env mein
          Token refresh automatically hota hai
```

### **Issue 3: "Response Schema Mismatch"**

```
Error: Field 'subscription_id' does not exist
Solution: Mock server pe structure different ho sakta hai
          Production server pe proper response milega
```

### **Issue 4: "Timeout Error"**

```
Error: Request timeout after 30s
Solution: Timeout value increase karo config mein
          Server slow hai to check karo
```

---

## 📋 Dependencies - Kaunse Libraries Use Hote Hain

| Package | Version | Kya Karta Hai |
|---------|---------|--------------|
| **axios** | 1.6.0 | HTTP requests ke liye (REST API calls) |
| **chai** | 4.3.10 | Assertions ke liye (testing library) |
| **mocha** | 10.2.0 | Test framework (organize tests) |
| **exceljs** | 4.4.0 | Excel file generation |
| **ejs** | 3.1.9 | HTML template engine (reports) |
| **dotenv** | 16.3.1 | Environment variables load karna |

---

## 🎬 Demo Ke Liye Tips

### **Demo Step 1: Project Show Karna**
```bash
# Open VS Code
# Folder structure explain karna
# Main files point out karna
```

### **Demo Step 2: Configuration Show Karna**
```bash
# .env file explain karna
# config/config.js dekhaana
# Credentials set hain ke verify karna
```

### **Demo Step 3: Test Files Dikhaana**
```bash
# tests/integration folder open karna
# 1-2 test files explain karna
# Positive/negative scenarios batana
```

### **Demo Step 4: Tests Execute Karna**
```bash
npm start
# Logs dekhaana
# Test execution watch karna
# Reports generate hone dekhaana
```

### **Demo Step 5: Reports Analyze Karna**
```bash
# HTML report browser mein open karna
# Pass/Fail counts dikhaana
# Detailed results explain karna
# Excel report dekhaana
```

### **Demo Script (Hinglish):**

```
"Namaste sabko! Yeh ek API automation framework hai.

Dekho, yahan 22+ test files hain jo different-different 
features test karte hain.

Iska main purpose hai Sadad Subscription APIs ke sab 
functionality test karna - positive scenarios aur negative 
scenarios dono.

Configuration mein humne API endpoints, credentials, 
timeouts sab set kiye hain.

Ab jab 'npm start' run karte hain to:
1. Sab integration tests execute hote hain
2. Har test apna request karta hai API ko
3. Response check hota hai assertions se
4. Results collection mein add hote hain
5. Finally Excel aur HTML reports generate hote hain

Reports mein dekh sakte ho ki kaunsa test pass hua 
aur kaunsa fail.

Agar koi test fail ho to error message mein kya issue 
hai vo likha hota hai.

Performance bhi check hota hai - agar response 5 seconds 
se zyada le to warning aata hai.

Overall system production-ready hai aur daily automated 
execution ke liye ready hai."
```

---

## 📞 Key Features Summary

### ✅ Implemented:
- ✅ 22+ integration test files
- ✅ Comprehensive API coverage
- ✅ Positive & negative test scenarios
- ✅ Excel report generation
- ✅ HTML report generation
- ✅ Multi-provider authentication (Sadad & Customer)
- ✅ Automatic token refresh
- ✅ Response schema validation
- ✅ Performance testing (response time)
- ✅ Detailed logging
- ✅ Error handling & reporting
- ✅ Data-driven testing
- ✅ Reusable utilities
- ✅ Postman collection integration
- ✅ Daily report automation (PowerShell script)

---

## 🎯 Enterprise Features

1. **Modular Architecture** - Code organized aur maintainable
2. **Reusable Utilities** - Common functions library
3. **Comprehensive Logging** - Sab operations logged
4. **Error Recovery** - Graceful failure handling
5. **Detailed Reports** - Multiple format reports
6. **Configuration Management** - Centralized config
7. **CI/CD Ready** - Automated execution possible
8. **Scalability** - New tests add karna easy hai

---

## 🚀 Production Ready Checklist

- ✅ Error handling robust hai
- ✅ Logging comprehensive hai
- ✅ Reports detailed hain
- ✅ Configuration externalized hai
- ✅ Credentials secure hain (environment variables)
- ✅ Code organized aur maintainable hai
- ✅ Performance monitored hai
- ✅ Authentication handled properly
- ✅ Timeout management implemented
- ✅ Test data structured hai

---

## 📝 Final Summary

Yeh framework **production-grade API testing solution** hai jo:

1. **Complete API Coverage** - Sab endpoints test hote hain
2. **Automated Reporting** - Manual effort nahi
3. **Enterprise Quality** - High standards maintained
4. **Easy to Maintain** - Code clean aur organized
5. **Scalable** - Naye tests add karna simple
6. **Reliable** - Consistent results

Sab kuch set up hai aur ready to use!

---

**Last Updated:** January 9, 2026
**Framework Type:** Enterprise API Automation Testing
**Status:** Production Ready ✅

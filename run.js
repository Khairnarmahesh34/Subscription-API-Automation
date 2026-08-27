const { executeAllTests } = require('./core/executealltests');
const { exec } = require('child_process');
const path = require('path');

async function main() {
  console.log('Starting Subscription API Automation...');
  await executeAllTests();
  console.log('Custom tests completed. Generating Newman report...');

  // Run Newman to generate reports
  const collectionPath = path.join(__dirname, 'collection/Subscription_API_Collection.json');
  const envPath = path.join(__dirname, 'env/Sadad_Subscription.env.json');
  const jsonReportPath = path.join(__dirname, 'reports/postman_test_run.json');
  const htmlReportPath = path.join(__dirname, 'reports/Subscription_report.html');

  const newmanCommand = `newman run "${collectionPath}" --environment "${envPath}" --reporters json,htmlextra --reporter-json-export "${jsonReportPath}" --reporter-htmlextra-export "${htmlReportPath}" --reporter-htmlextra-title "Newman Run Dashboard" --suppress-exit-code`;

  exec(newmanCommand, (error, stdout, stderr) => {
    if (error) {
      console.error(`Newman execution error: ${error}`);
      return;
    }
    if (stderr) {
      console.error(`Newman stderr: ${stderr}`);
    }
    console.log(`Newman stdout: ${stdout}`);
    console.log('Newman report generation completed.');
    console.log('Automation completed.');
  });
}

main().catch(console.error);
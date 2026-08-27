# Daily Newman Report Generation Script
# This script runs the Postman collection with Newman and generates HTML and JSON reports

# Set the working directory to the project root
Set-Location "C:\Users\mahesh.khairnar\Pictures\Susbcription_Api_Automation"

# Run Newman with the collection and environment
newman run collection/Subscription_API_Collection.json `
  --environment env/Sadad_Subscription.env.json `
  --reporters json,htmlextra `
  --reporter-json-export reports/postman_test_run.json `
  --reporter-htmlextra-export reports/Subscription_report.html `
  --reporter-htmlextra-title "Newman Run Dashboard" `
  --suppress-exit-code

Write-Host "Newman reports generated successfully."
Write-Host "JSON Report: reports/postman_test_run.json"
Write-Host "HTML Report: reports/Subscription_report.html"
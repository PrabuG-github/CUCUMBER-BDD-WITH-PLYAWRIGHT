const report = require('multiple-cucumber-html-reporter');
const path = require('path');
const os = require('os');
const fs = require('fs');

const reportsDir = path.resolve(process.cwd(), 'reports');
const jsonReportFile = path.join(reportsDir, 'cucumber-report.json');

if (!fs.existsSync(jsonReportFile)) {
  console.log(`[ReportGenerator] Report JSON not found at "${jsonReportFile}". Skipping report generation.`);
  process.exit(0);
}

try {
  report.generate({
    jsonDir: reportsDir,
    reportPath: path.join(reportsDir, 'html-report'),
    reportName: 'Playwright Cucumber BDD Enterprise Test Automation Report',
    pageTitle: 'E2E Test Execution Summary',
    displayDuration: true,
    metadata: {
      browser: {
        name: (process.env.BROWSER || 'chromium').toLowerCase(),
        version: 'latest'
      },
      device: os.hostname(),
      platform: {
        name: os.platform() === 'win32' ? 'windows' : os.platform() === 'darwin' ? 'osx' : 'linux',
        version: os.release()
      }
    },
    customData: {
      title: 'Execution Information',
      data: [
        { label: 'Framework', value: 'Playwright + Cucumber BDD (TypeScript)' },
        { label: 'Environment URL', value: process.env.BASE_URL || 'https://www.saucedemo.com' },
        { label: 'Headless Mode', value: process.env.HEADLESS || 'true' },
        { label: 'Generated At', value: new Date().toLocaleString() }
      ]
    }
  });
  console.log(`[ReportGenerator] Rich HTML Report created: ${path.join(reportsDir, 'html-report', 'index.html')}`);
} catch (error) {
  console.error('[ReportGenerator] Failed to generate HTML report:', error);
}


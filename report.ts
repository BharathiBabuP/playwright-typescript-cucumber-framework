import report from 'multiple-cucumber-html-reporter';
import os from 'os';

report.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html',
  metadata: {
    browser: { name: 'chromium', version: 'latest' },
    device: 'Local Machine',
    platform: { name: os.type(), version: os.release() }
  },
  customData: {
    title: 'Execution Info',
    data: [
      { label: 'Project', value: 'Playwright Cucumber Framework' },
      { label: 'Environment', value: 'QA' }
    ]
  }
});

const common = {
  requireModule: ['ts-node/register'],
  require: [
    'src/support/**/*.ts',
    'src/step-definitions/**/*.ts'
  ],
  paths: ['src/features/**/*.feature'],
  format: [
    'summary',
    'progress-bar',
    'json:reports/cucumber-report.json',
    'html:reports/cucumber-report.html'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  dryRun: false
};

module.exports = {
  default: {
    ...common,
    parallel: 1
  },
  smoke: {
    ...common,
    tags: '@smoke',
    parallel: 1
  },
  regression: {
    ...common,
    tags: '@regression',
    parallel: 2
  }
};


import { BeforeAll, AfterAll, Before, After, AfterStep, Status, setDefaultTimeout, ITestCaseHookParameter } from '@cucumber/cucumber';
import { Browser } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';
import { BrowserManager } from './browser-manager';
import { CustomWorld } from './custom-world';
import { Config } from '../config/environment';
import { logger } from './logger';

// Set global step timeout from config
setDefaultTimeout(Config.defaultTimeout);

let sharedBrowser: Browser;

BeforeAll(async function () {
  logger.info('========== TEST SUITE INITIALIZATION ==========');
  
 

  sharedBrowser = await BrowserManager.launchBrowser();
});

Before(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  this.scenarioName = scenario.pickle.name;
  logger.info(`>>> Starting Scenario: [${this.scenarioName}]`);

  this.browser = sharedBrowser;
  this.context = await BrowserManager.createContext(this.browser, this.scenarioName);
  const page = await this.context.newPage();
  this.initPages(page);
});

AfterStep(async function (this: CustomWorld, { pickleStep, result }) {
  if (result.status === Status.FAILED) {
    logger.error(`Step FAILED: "${pickleStep.text}" - ${result.message}`);
  } else {
    logger.debug(`Step PASSED: "${pickleStep.text}"`);
  }
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  const isFailed = scenario.result?.status === Status.FAILED;
  const sanitizedScenarioName = (this.scenarioName || 'scenario').replace(/[^a-zA-Z0-9_-]/g, '_');

  try {
    // Capture screenshot on failure or if configured to always take screenshot
    if (this.page && (isFailed || Config.takeScreenshot === 'on')) {
      const screenshot = await this.page.screenshot({
        path: path.resolve(process.cwd(), 'reports', 'screenshots', `${sanitizedScenarioName}.png`),
        fullPage: true
      });
      await this.attach(screenshot, 'image/png');
      logger.info(`Screenshot captured for: ${this.scenarioName}`);
    }

    // Capture Playwright Trace
    if (this.context && (Config.recordTrace === 'on' || (Config.recordTrace === 'retain-on-failure' && isFailed))) {
      const tracePath = path.resolve(process.cwd(), 'reports', 'traces', `${sanitizedScenarioName}.zip`);
      await this.context.tracing.stop({ path: tracePath });
      await this.attach(`Playwright Trace saved to: ${tracePath}`, 'text/plain');
      logger.info(`Trace saved: ${tracePath}`);
    } else if (this.context) {
      await this.context.tracing.stop();
    }

    // Attach Video if recorded
    if (this.page && Config.recordVideo !== 'off') {
      const video = this.page.video();
      if (video) {
        const videoPath = await video.path();
        if (isFailed || Config.recordVideo === 'on') {
          await this.attach(`Video saved at: ${videoPath}`, 'text/plain');
        }
      }
    }
  } catch (error) {
    logger.error(`Error during scenario teardown hook: ${error}`);
  } finally {
    if (this.page) {
      await this.page.close();
    }
    if (this.context) {
      await this.context.close();
    }
    logger.info(`<<< Completed Scenario: [${this.scenarioName}] with status: ${scenario.result?.status}`);
  }
});

AfterAll(async function () {
  logger.info('========== TEST SUITE TEARDOWN ==========');
  await BrowserManager.closeBrowser();
});


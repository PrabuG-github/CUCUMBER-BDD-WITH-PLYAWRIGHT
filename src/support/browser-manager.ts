import { chromium, firefox, webkit, Browser, BrowserContext, LaunchOptions } from 'playwright';
import { Config } from '../config/environment';
import { logger } from './logger';
import * as path from 'path';

export class BrowserManager {
  private static browser: Browser | null = null;

  public static async launchBrowser(): Promise<Browser> {
    const launchOptions: LaunchOptions = {
      headless: Config.headless,
      slowMo: Config.slowMo,
      args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-setuid-sandbox']
    };

    logger.info(`Launching browser: [${Config.browser}] | Headless: [${Config.headless}]`);

    switch (Config.browser) {
      case 'firefox':
        this.browser = await firefox.launch(launchOptions);
        break;
      case 'webkit':
        this.browser = await webkit.launch(launchOptions);
        break;
      case 'chromium':
      default:
        this.browser = await chromium.launch(launchOptions);
        break;
    }

    return this.browser;
  }

  public static async createContext(browser: Browser, scenarioName: string): Promise<BrowserContext> {
    const sanitizedScenarioName = scenarioName.replace(/[^a-zA-Z0-9_-]/g, '_');
    const videoDir = path.resolve(process.cwd(), 'reports', 'videos', sanitizedScenarioName);

    const contextOptions: Parameters<Browser['newContext']>[0] = {
      viewport: Config.viewport,
      ignoreHTTPSErrors: true
    };

    if (Config.recordVideo !== 'off') {
      contextOptions.recordVideo = {
        dir: videoDir,
        size: Config.viewport
      };
    }

    const context = await browser.newContext(contextOptions);
    context.setDefaultTimeout(Config.defaultTimeout);
    context.setDefaultNavigationTimeout(Config.defaultTimeout);

    if (Config.recordTrace !== 'off') {
      await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
      });
    }

    return context;
  }

  public static async closeBrowser(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      logger.info('Browser instance closed.');
    }
  }
}


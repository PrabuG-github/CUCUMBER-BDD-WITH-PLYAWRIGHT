import { Page, Locator } from 'playwright';
import { Config } from '../config/environment';
import { logger } from '../support/logger';

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a relative or absolute URL
   */
  public async goto(relativeOrAbsoluteUrl: string = ''): Promise<void> {
    const targetUrl = relativeOrAbsoluteUrl.startsWith('http')
      ? relativeOrAbsoluteUrl
      : `${Config.baseUrl}${relativeOrAbsoluteUrl.startsWith('/') ? '' : '/'}${relativeOrAbsoluteUrl}`;

    logger.info(`Navigating to URL: ${targetUrl}`);
    await this.page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Helper to normalize locator or selector string
   */
  protected getLocator(selectorOrLocator: string | Locator): Locator {
    return typeof selectorOrLocator === 'string'
      ? this.page.locator(selectorOrLocator)
      : selectorOrLocator;
  }

  /**
   * Wait for element to be visible
   */
  public async waitForElement(selectorOrLocator: string | Locator, timeoutMs: number = Config.defaultTimeout): Promise<Locator> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible', timeout: timeoutMs });
    return locator;
  }

  /**
   * Click an element safely
   */
  public async click(selectorOrLocator: string | Locator): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    logger.info(`Clicking element: ${locator}`);
    await locator.click();
  }

  /**
   * Fill text input
   */
  public async fill(selectorOrLocator: string | Locator, text: string): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    logger.info(`Filling text into element: ${locator}`);
    await locator.fill(text);
  }

  /**
   * Clear text input and type
   */
  public async clearAndType(selectorOrLocator: string | Locator, text: string): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Get text content from an element
   */
  public async getText(selectorOrLocator: string | Locator): Promise<string> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    const text = (await locator.textContent()) || '';
    return text.trim();
  }

  /**
   * Check if element is visible
   */
  public async isVisible(selectorOrLocator: string | Locator, timeoutMs: number = 5000): Promise<boolean> {
    try {
      const locator = this.getLocator(selectorOrLocator);
      await locator.waitFor({ state: 'visible', timeout: timeoutMs });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Select dropdown option by value or label
   */
  public async selectOption(selectorOrLocator: string | Locator, valueOrLabel: string): Promise<void> {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    logger.info(`Selecting option: "${valueOrLabel}"`);
    await locator.selectOption({ label: valueOrLabel });
  }

  /**
   * Wait for URL to match string or regex
   */
  public async waitForURL(urlOrRegExp: string | RegExp): Promise<void> {
    logger.info(`Waiting for URL: ${urlOrRegExp}`);
    await this.page.waitForURL(urlOrRegExp);
  }

  /**
   * Get Current URL
   */
  public getCurrentURL(): string {
    return this.page.url();
  }

  /**
   * Get Page Title
   */
  public async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take screenshot of current page
   */
  public async takeScreenshot(name: string = 'screenshot'): Promise<Buffer> {
    return await this.page.screenshot({ fullPage: true });
  }
}


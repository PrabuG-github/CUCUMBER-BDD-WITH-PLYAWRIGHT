import { Page, Locator } from 'playwright';
import { BasePage } from './base.page';
import { logger } from '../support/logger';

export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly loginLogo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.loginLogo = page.locator('.login_logo');
  }

  /**
   * Open login page
   */
  public async open(): Promise<void> {
    await this.goto('/');
  }

  /**
   * Check if login page is loaded
   */
  public async isLoaded(): Promise<boolean> {
    return await this.isVisible(this.loginButton);
  }

  /**
   * Perform login action
   */
  public async login(username?: string, password?: string): Promise<void> {
    logger.info(`Attempting login with username: "${username || '<empty>'}"`);
    if (username !== undefined && username !== '') {
      await this.fill(this.usernameInput, username);
    } else {
      await this.usernameInput.clear();
    }

    if (password !== undefined && password !== '') {
      await this.fill(this.passwordInput, password);
    } else {
      await this.passwordInput.clear();
    }

    await this.click(this.loginButton);
  }

  /**
   * Get displayed error message
   */
  public async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error banner is displayed
   */
  public async isErrorDisplayed(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }
}


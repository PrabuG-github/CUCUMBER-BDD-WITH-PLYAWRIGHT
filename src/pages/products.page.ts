import { Page, Locator } from 'playwright';
import { BasePage } from './base.page';
import { logger } from '../support/logger';

export class ProductsPage extends BasePage {
  // Locators
  private readonly pageTitle: Locator;
  private readonly inventoryList: Locator;
  private readonly inventoryItems: Locator;
  private readonly shoppingCartBadge: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly burgerMenuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryList = page.locator('[data-test="inventory-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  /**
   * Check if products page is displayed
   */
  public async isLoaded(): Promise<boolean> {
    return await this.isVisible(this.pageTitle);
  }

  /**
   * Get products header title
   */
  public async getHeaderTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  /**
   * Get count of displayed inventory items
   */
  public async getProductCount(): Promise<number> {
    await this.inventoryItems.first().waitFor({ state: 'visible' });
    return await this.inventoryItems.count();
  }

  /**
   * Add item to cart by product name
   */
  public async addProductToCart(productName: string): Promise<void> {
    logger.info(`Adding product to cart: "${productName}"`);
    const itemContainer = this.page.locator('[data-test="inventory-item"]').filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName })
    });
    const addButton = itemContainer.locator('button[data-test^="add-to-cart"]');
    await addButton.click();
  }

  /**
   * Get number of items in shopping cart badge
   */
  public async getCartItemCount(): Promise<number> {
    const isBadgeVisible = await this.isVisible(this.shoppingCartBadge, 2000);
    if (!isBadgeVisible) {
      return 0;
    }
    const countText = await this.getText(this.shoppingCartBadge);
    return parseInt(countText, 10);
  }

  /**
   * Perform logout through sidebar menu
   */
  public async logout(): Promise<void> {
    logger.info('Performing logout');
    await this.click(this.burgerMenuButton);
    await this.click(this.logoutLink);
  }
}


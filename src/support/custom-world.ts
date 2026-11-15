import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';




import { Browser, BrowserContext, Page } from 'playwright';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { amazon } from '../pages/amazon.page';
import { logger } from './logger';

export interface ICustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  loginPage?: LoginPage;
  productsPage?: ProductsPage;
  scenarioName?: string;
  amazon? :amazon;
  initPages(page: Page): void;
}

export class CustomWorld extends World implements ICustomWorld {
  
  
  public browser?: Browser;
  public context?: BrowserContext;
  public page?: Page;



  public loginPage?: LoginPage;
  public productsPage?: ProductsPage;
  public amazon?: amazon; 


  
  public scenarioName?: string;
  public logger = logger;

  constructor(options: IWorldOptions) {
    super(options);
  }

  public initPages(page: Page): void {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.productsPage = new ProductsPage(page);
    this.amazon = new amazon(page);
  }
}

setWorldConstructor(CustomWorld);


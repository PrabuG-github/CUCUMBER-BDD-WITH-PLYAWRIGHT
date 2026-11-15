import { Page } from "playwright";
import { BasePage } from "./base.page";
import { Locator } from "playwright";


export class amazon extends BasePage
{   
 
  private readonly URL: string;
  private readonly searchBox : Locator;
  private readonly searchButton : Locator;
  
    constructor(page: Page) {
      super(page);
      this.URL = "https://www.amazon.in/";
      this.searchBox = page.locator("#twotabsearchtextbox");
      this.searchButton =  page.locator("#nav-search-submit-button");
    }



    public async navigateToURL()
    {
      await this.page.goto(this.URL);  
    }


    public async enterTextToSearchBox(searchText:string)
    {
        await this.searchBox.fill(searchText);
    }


    public async clickTheSearchButton()
    {
        await this.searchButton.click();
        await this.page.waitForTimeout(10000);
    }


}
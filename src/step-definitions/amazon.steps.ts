import { Given, When } from "@cucumber/cucumber";
import { CustomWorld } from "../support/custom-world";


Given<CustomWorld>("I am on the amazon page",async function() {
    
    await this.amazon?.navigateToURL();
})


When<CustomWorld>("I search for a product {string}",async function (searchText:string) {

    await this.amazon?.enterTextToSearchBox(searchText);
})

When<CustomWorld>("I click on the search button", async function () {

    await this.amazon?.clickTheSearchButton();

    
    
})
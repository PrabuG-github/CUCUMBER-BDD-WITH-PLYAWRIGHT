@products
Feature: Product Inventory & Catalog Management
  As an authenticated user
  I want to browse available products and add items to my cart
  So that I can purchase desired items

  Background:
    Given the user navigates to the SauceDemo login page
    And the user enters username "standard_user" and password "secret_sauce"
    And clicks the login button
    And the user should be redirected to the products catalog page

   @regression
  Scenario: Add product to shopping cart and verify badge update
    Given the products catalog contains at least 1 item
    When the user adds "Sauce Labs Backpack" to the shopping cart
    Then the shopping cart badge count should be 1

  @regression
  Scenario: User can successfully log out from the application
    When the user opens the navigation menu and clicks logout
    Then the user should be returned to the login page


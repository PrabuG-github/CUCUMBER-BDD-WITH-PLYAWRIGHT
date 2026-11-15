@auth
Feature: User Authentication & Authorization
  As a registered user of SauceDemo
  I want to log in with my credentials
  So that I can access the product catalog and manage my orders

  Background:
    Given the user navigates to the SauceDemo login page

   @regression @positive
  Scenario: Successful login with valid credentials
    When the user enters username "standard_user" and password "secret_sauce"
    And clicks the login button
    Then the user should be redirected to the products catalog page
    And the page header should display "Products"

  @regression @negative
  Scenario: Login failure with locked-out user
    When the user enters username "locked_out_user" and password "secret_sauce"
    And clicks the login button
    Then an error message should be displayed saying "Epic sadface: Sorry, this user has been locked out."

  @regression @negative
  Scenario Outline: Validation message for missing or invalid login credentials
    When the user enters username "<username>" and password "<password>"
    And clicks the login button
    Then an error message should be displayed saying "<errorMessage>"

    Examples:
      | username        | password       | errorMessage                                                              |
      |                 | secret_sauce   | Epic sadface: Username is required                                        |
      | standard_user   |                | Epic sadface: Password is required                                        |
      | invalid_user    | wrong_password  | Epic sadface: Username and password do not match any user in this service |






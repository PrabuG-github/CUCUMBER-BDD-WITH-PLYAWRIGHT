@amazon @smoke
Feature: To test amazon page

  Scenario: Search for product on amazon
    Given I am on the amazon page
    When I search for a product "phone"
    And I click on the search button

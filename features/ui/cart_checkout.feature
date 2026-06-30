@ui @cart
Feature: Add products to cart and checkout
  As a logged-in customer
  I want to add products to my cart and complete checkout
  So that I can purchase items from SauceDemo

  Background:
    Given I am logged in as "standard_user"

  @smoke
  Scenario: Add a single product to the cart and complete checkout
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1" item
    When I proceed to checkout with the following details:
      | firstName | lastName | postalCode |
      | John      | Doe      | 12345      |
    Then I should see the order confirmation message "Thank you for your order!"

  Scenario: Add multiple products to the cart
    When I add the following products to the cart:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Then the cart badge should show "2" item

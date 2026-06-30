@ui @login
Feature: Login functionality on SauceDemo
  As a registered user
  I want to log in to the SauceDemo application
  So that I can access the product catalog

  Background:
    Given I am on the SauceDemo login page

  @smoke @positive
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
    And I should see the page title "Products"

  @negative
  Scenario Outline: Unsuccessful login with invalid credentials
    When I login with username "<username>" and password "<password>"
    Then I should see an error message "<errorMessage>"

    Examples:
      | username        | password       | errorMessage                                                               |
      | locked_out_user | secret_sauce   | Epic sadface: Sorry, this user has been locked out.                       |
      | invalid_user    | wrong_password | Epic sadface: Username and password do not match any user in this service |
      |                 | secret_sauce   | Epic sadface: Username is required                                        |

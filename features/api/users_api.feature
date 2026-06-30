@api @users
Feature: Users API validation
  As an SQA engineer
  I want to validate the Users REST API
  So that I can confirm CRUD operations behave correctly

  @smoke
  Scenario: Get a paginated list of users
    When I send a GET request to "/api/users?page=2"
    Then the response status code should be 200
    And the response should contain a "data" array

  Scenario: Get a single existing user
    When I send a GET request to "/api/users/2"
    Then the response status code should be 200
    And the response field "data.id" should equal "2"

  Scenario: Get a non-existing user returns 404
    When I send a GET request to "/api/users/23"
    Then the response status code should be 404

  Scenario: Create a new user
    When I send a POST request to "/api/users" with body:
      """
      {
        "name": "Muhammad Hamza",
        "job": "SQA Automation Engineer"
      }
      """
    Then the response status code should be 201
    And the response field "name" should equal "Muhammad Hamza"

  Scenario: Update an existing user's job title
    When I send a PUT request to "/api/users/2" with body:
      """
      { "job": "Senior SQA Engineer" }
      """
    Then the response status code should be 200
    And the response field "job" should equal "Senior SQA Engineer"

  Scenario: Delete a user
    When I send a DELETE request to "/api/users/2"
    Then the response status code should be 204

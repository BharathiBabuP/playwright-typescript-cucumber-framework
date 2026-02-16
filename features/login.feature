Feature: Login functionality

  Background:
    Given the user launches the application

  Scenario: Successful login with valid credentials
    When the user logs in with username "standard_user" and password "secret_sauce"
    Then the login should be successful

  Scenario: Unsuccessful login with invalid credentials
    When the user logs in with username "invalid_user" and password "wrong_password"
    Then the login should fail

  Scenario: Multiple login attempts using Data Table
    When the user tries to login with following credentials
      | username        | password        |
      | standard_user   | secret_sauce    |
      | invalid_user    | wrong_password  |
    Then the login results should be validated

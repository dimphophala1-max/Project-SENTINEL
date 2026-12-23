Feature: OWASP Juice Shop functionality

  Scenario: User can access the Juice Shop homepage
    Given the user opens the Juice Shop application
    When the homepage loads
    Then the homepage should be displayed successfully

  Scenario: User can search for a product
    Given the user is on the Juice Shop homepage
    When the user searches for "Apple"
    Then the Apple Juice product should be displayed

  Scenario: User can add a product to the shopping basket
    Given the user is on the Juice Shop homepage
    When the user adds Apple Juice to the basket
    Then Apple Juice should appear in the shopping basket

  Scenario: User can remove a product from the shopping basket
    Given the user has Apple Juice in the shopping basket
    When the user removes Apple Juice
    Then the shopping basket should no longer contain Apple Juice

  Scenario: User cannot log in with invalid credentials
    Given the user is on the login page
    When the user enters invalid login credentials
    Then an invalid email or password message should be displayed

  Scenario: Unauthenticated user must log in before checkout
    Given an unauthenticated user has a product in the shopping basket
    When the user attempts to proceed to checkout
    Then the user should be redirected to the login page
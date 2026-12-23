// Generated from: tests\features\juice-shop.feature
import { test } from "../../../fixtures/test-fixtures.ts";

test.describe('OWASP Juice Shop functionality', () => {

  test('User can access the Juice Shop homepage', async ({ Given, When, Then, homePage, page }) => { 
    await Given('the user opens the Juice Shop application', null, { homePage }); 
    await When('the homepage loads', null, { page }); 
    await Then('the homepage should be displayed successfully', null, { homePage }); 
  });

  test('User can search for a product', async ({ Given, When, Then, homePage }) => { 
    await Given('the user is on the Juice Shop homepage', null, { homePage }); 
    await When('the user searches for "Apple"', null, { homePage }); 
    await Then('the Apple Juice product should be displayed', null, { homePage }); 
  });

  test('User can add a product to the shopping basket', async ({ Given, When, Then, homePage }) => { 
    await Given('the user is on the Juice Shop homepage', null, { homePage }); 
    await When('the user adds Apple Juice to the basket', null, { homePage }); 
    await Then('Apple Juice should appear in the shopping basket', null, { homePage }); 
  });

  test('User can remove a product from the shopping basket', async ({ Given, When, Then, homePage }) => { 
    await Given('the user has Apple Juice in the shopping basket', null, { homePage }); 
    await When('the user removes Apple Juice', null, { homePage }); 
    await Then('the shopping basket should no longer contain Apple Juice', null, { homePage }); 
  });

  test('User cannot log in with invalid credentials', async ({ Given, When, Then, loginPage }) => { 
    await Given('the user is on the login page', null, { loginPage }); 
    await When('the user enters invalid login credentials', null, { loginPage }); 
    await Then('an invalid email or password message should be displayed', null, { loginPage }); 
  });

  test('Unauthenticated user must log in before checkout', async ({ Given, When, Then, homePage }) => { 
    await Given('an unauthenticated user has a product in the shopping basket', null, { homePage }); 
    await When('the user attempts to proceed to checkout', null, { homePage }); 
    await Then('the user should be redirected to the login page', null, { homePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\juice-shop.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user opens the Juice Shop application","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the homepage loads","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the homepage should be displayed successfully","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given the user is on the Juice Shop homepage","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When the user searches for \"Apple\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Apple\"","children":[{"start":23,"value":"Apple","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then the Apple Juice product should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":18,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given the user is on the Juice Shop homepage","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When the user adds Apple Juice to the basket","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then Apple Juice should appear in the shopping basket","stepMatchArguments":[]}]},
  {"pwTestLine":24,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":25,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given the user has Apple Juice in the shopping basket","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When the user removes Apple Juice","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then the shopping basket should no longer contain Apple Juice","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":31,"gherkinStepLine":24,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When the user enters invalid login credentials","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then an invalid email or password message should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":37,"gherkinStepLine":29,"keywordType":"Context","textWithKeyword":"Given an unauthenticated user has a product in the shopping basket","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When the user attempts to proceed to checkout","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"Then the user should be redirected to the login page","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 8fac115f
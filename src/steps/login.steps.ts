import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { CustomWorld } from "../utils/world";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

Given("the user launches the application", async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When(
  "the user logs in with username {string} and password {string}",
  async function (this: CustomWorld, username: string, password: string) {
    await loginPage.login(username, password);
  },
);

Then("the login should be successful", async function () {
  await loginPage.verifySuccessfulLogin();
});

Then("the login should fail", async function () {
  await loginPage.verifyLoginFailure();
});

When(
  "the user tries to login with following credentials",
  async function (this: CustomWorld, dataTable: DataTable) {
    const credentials = dataTable.hashes();
    for (const row of credentials) {
      await loginPage.navigate();
      await loginPage.login(row.username, row.password);
      if (row.username === "standard_user") {
        await loginPage.verifySuccessfulLogin();
      } else {
        await loginPage.verifyLoginFailure();
      }
    }
  },
);

Then("the login results should be validated", async function () {
  console.log("Validation logic placeholder");
});

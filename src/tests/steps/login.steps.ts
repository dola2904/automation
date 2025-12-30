
import { When } from  "@cucumber/cucumber";
import LoginPage from "../page-objects/LoginPage"
import { pageFixture } from "../hooks/pageFixtures";
import data from "../data/local/users.json";

let login: LoginPage;

When('hace login con el usuario {string} y la contraseña {string}',{timeout:60000},async (username, password) => {
    login =  new LoginPage(pageFixture.page);
    await login.signIn(username, password)
});

When('hace login con el rol {string}', {timeout:60000},async (rol) => {
    login =  new LoginPage(pageFixture.page);
    const user = data[rol as keyof typeof data];
    await login.signIn(user.username, user.password);
});
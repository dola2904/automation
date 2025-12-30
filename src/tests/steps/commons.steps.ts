import { Given, When, Then} from  "@cucumber/cucumber";
import Commons from "../helpers/Commons"
import { pageFixture } from "../hooks/pageFixtures";
import Store from "../helpers/store/Store";
import { DataManager } from "../helpers/DataManager";

let commons: Commons;

Then('el usuario puede descargar los datos de prueba', {timeout:150000}, async() => {
    Store.setupStore();

    let dataManager: DataManager;
    dataManager  = new DataManager();

    await dataManager.setupTestDataFromAzure()
})

Given('que el usuario ingresa a finanzas', {timeout:50000}, async() => {
    commons =  new Commons(pageFixture.page);
    await commons.navigateToLoginPageInFinanzas()
})

Given('que el usuario ingresa a mipe', {timeout:50000}, async() => {
    commons =  new Commons(pageFixture.page);
    await commons.navigateToLoginPageInMIPE()
})

Then('Selecciona el card de provedores {string}', {timeout:80000}, async(card) => {
    await commons.selectProviderMenuCard(card)
})

Then('Selecciona el card de PEI {string}', {timeout:80000}, async(card) => {
    await commons.selectPEIMenuCard(card)
})

Then('confirma un resultado', {timeout:100000}, async() => {
    await commons.confirmSingleCardResult()
})

Then('se valida el mensaje de confirmacion {string}', {timeout:20000}, async(message) => {
    await commons.validateSuccessMessage(message);
})

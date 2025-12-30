import {Before, BeforeAll, After, AfterAll, Status, AfterStep}  from "@cucumber/cucumber";
import {chromium, Browser, Page, BrowserContext} from "@playwright/test"
import { pageFixture } from "./pageFixtures";

let browser: Browser;
let page: Page;
let context: BrowserContext;

BeforeAll(async function () {
    browser = await chromium.launch({headless:false, slowMo:5000})
});

Before(async function () {
    context = await browser.newContext();
    page = await context.newPage();
    pageFixture.page = page;
});

After(async function ({pickle, result}) {

    if(result?.status == Status.FAILED){
        const img = await pageFixture.page.screenshot({path:`./test-result/screenshots/${pickle.name}.png`, type:"png"});
        await this.attach(img, "image/png");
    }
    await pageFixture.page.close();
    await context.close();
});

AfterStep(async function ({pickle}) {
    // const img = await pageFixture.page.screenshot({path:`./test-result/screenshots/${pickle.name}.png`, type:"png"});
    // await this.attach(img, "image/png");
});

AfterAll(async function () {
    await browser.close();
    console.log("after all 1")
});

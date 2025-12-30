import { Page } from "@playwright/test";
import PlaywrightWrapper from "../helpers/PlaywrightWrappers";

export default class LoginPage {

    private base: PlaywrightWrapper;

    constructor(private page: Page) {
        this.base = new PlaywrightWrapper(page);
    }

    private Elements = {
        userName: "#Username",
        password: "#Password",
        btnEnter: "text=Ingresar",
        cibertherapyChk: "//*[@id='immediateMessagePopup']//label",
        cibertherapyBtn: "//*[@id='immediateMessagePopup']//button",
        PEIbtn: "//*[@id='immediateMessagePopup']//button"
    }

    async signIn(userName: string, password: string) {
        await this.page.locator(this.Elements.userName).waitFor({state:"visible"});
        await this.page.locator(this.Elements.userName).fill(userName);
        await this.page.locator(this.Elements.password).fill(password);
        await this.page.locator(this.Elements.btnEnter).click();

        if(await this.page.locator(this.Elements.cibertherapyChk).isVisible()){
            await this.base.waitAndClick(this.Elements.cibertherapyChk);
            await this.base.waitAndClick(this.Elements.cibertherapyBtn);
        }

        if(await this.page.locator(this.Elements.PEIbtn).isVisible()){
            await this.base.waitAndClick(this.Elements.PEIbtn);
            if(await this.page.locator(this.Elements.PEIbtn).isVisible()){
                await this.base.waitAndClick(this.Elements.PEIbtn);
            }
        }
    }
    
}
import { Page, expect } from "@playwright/test";
import PlaywrightWrapper from "./PlaywrightWrappers";
import Config from "../../constants/Config";


export default class Commons {

    private base: PlaywrightWrapper;
    
    constructor(private page: Page) {
        this.base = new PlaywrightWrapper(page);
    }

    private Elements = {
        cardResult: ".bg-container > div",
        successMessage: "//div[@id='swal2-content']",
    }

    async navigateToLoginPageInFinanzas() {
        await this.base.goto(Config.FINANZAS_URL);
    }

    async navigateToLoginPageInMIPE() {
        await this.base.goto(Config.MIPE_URL);
    }

    async selectProviderMenuCard(card: string) {
        await this.page.locator('li').filter({ hasText: 'Proveedor' }).waitFor({state:"visible"})
        await this.page.locator('li').filter({ hasText: 'Proveedor' }).click();
        await this.page.locator(`//h3[contains(.,'${card}')]`).first().click();
    }

    async selectMipeStudentMenuCard(card: string) {
        await this.page.locator('li').filter({ hasText: 'Estudiante' }).waitFor({state:"visible"})
        await this.page.locator('li').filter({ hasText: 'Estudiante' }).click();
        await this.base.waitAndClick("//h3[contains(.,'"+card+"')]");
    }

    async selectPEIMenuCard(card: string) {
        await this.page.locator("//a[contains(.,'PEI')]").first().waitFor({state:"visible"});
        await this.page.locator("//a[contains(.,'PEI')]").first().click();
        await this.base.waitAndClick("//h3[contains(.,'"+card+"')]");
    }

    async selectMipeMenuCardByDescription(card: string) {
        await this.page.locator('li').filter({ hasText: 'Estudiante' }).waitFor({state:"visible"})
        await this.page.locator('li').filter({ hasText: 'Estudiante' }).click();
        await this.page.locator("//p[contains(.,'"+card+"')]").first().click();
    }

    async confirmSingleCardResult() {
        await this.page.locator(this.Elements.cardResult).first().waitFor({state:"visible"});
        await this.page.locator(this.Elements.cardResult).first().scrollIntoViewIfNeeded({timeout:10000});       
        const cardResult = await this.page.locator(this.Elements.cardResult).count();
        expect(cardResult).toBeGreaterThan(0)
    }

    async validateMessage(message: string, element: string) {
        const elementText = await this.page.locator(element).textContent();
        if (!elementText) {
            throw new Error(`El elemento localizado por '${element}' no contiene texto.`);
        }
        expect(elementText).toContain(message);
    }
    
    async validateSuccessMessage(message: string) {
        await this.validateMessage(message, this.Elements.successMessage);
    }
}
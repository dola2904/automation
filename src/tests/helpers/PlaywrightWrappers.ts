import { Page } from "@playwright/test";

export default class PlaywrightWrapper {
  constructor(private page: Page) {}

  private Elements = {
    actionsBtn: "(//button[contains(., 'Acciones')])[1]",
    actionsDropDown: "(//div[@class='dropdown-menu dropdown-menu-right show'])",
  };

  async goto(url: string) {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
    });
  }

  async isVisible(locator: string): Promise<boolean> {
    const element = this.page.locator(locator);
    const result = await element.isVisible();

    if (!result) {
      return false;
    }
    return true;
  }

  async waitAndClick(locator: string) {
    const element = this.page.locator(locator).first();
    await element.waitFor({
      state: "visible",
    });
    await element.click();
  }

  async wait(locator: string) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
  }

  async waitAndFill(locator: string, value: any) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.fill(value);
  }

  async waitFillAndEnter(locator: string, value: any) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.fill(value);
    await this.page.keyboard.press("Enter");
  }

  async fillIfVisible(locator: string, value: any) {
    const element = this.page.locator(locator);
    let visible = await element.isVisible();

    if (visible) {
      const element = this.page.locator(locator);
      await element.fill(value);
    }
  }

  async optionalFill(locator: string, value: any) {
    if (value !== undefined && value !== null && value !== "") {
      const element = this.page.locator(locator);
      if (await element.isVisible()) {
        await element.fill(value);
      }
    }
  }

  async clickIfVisible(locator: string) {
    if (await this.isVisible(locator)) {
      const element = this.page.locator(locator);
      await element.click();
    }
  }

  async selectByIndex(locator: string, index: number) {
    const element = this.page.locator(locator);
    let visible = await element.isVisible();

    if (visible) {
      const element = this.page.locator(locator);
      await element.selectOption({ index: index });
    }
  }

  async selectByText(locator: string, text: string) {
    const element = this.page.locator(locator);
    let visible = await element.isVisible();

    if (visible) {
      const element = this.page.locator(locator);
      await element.selectOption({ label: text });
    }
  }

  async selectRandomDropdownOption(locator: string) {
    const element = this.page.locator(locator);
    await element.waitFor({ state: "visible" });

    await element.click();

    const optionsLocator = this.page.locator("ul[role='listbox'] li");
    await optionsLocator.first().waitFor({ state: "visible" });

    const count = await optionsLocator.count();
    if (count === 0) {
      throw new Error("No hay opciones disponibles en el dropdown.");
    }

    const randomIndex = Math.floor(Math.random() * count);

    for (let i = 0; i <= randomIndex; i++) {
      await this.page.keyboard.press("ArrowDown");
    }

    await this.page.keyboard.press("Enter");
  }

  async optionalFillDropdownSelectFirst(locator: string, value?: any) {
    if (value !== undefined && value !== null && value !== "") {
      const element = this.page.locator(locator);
      await element.waitFor({
        state: "visible",
      });
      await element.fill(value);
      await this.page.keyboard.press("Enter");
    } else {
      const element = this.page.locator(locator);
      let visible = await element.isVisible();
      if (visible) {
        await element.clear();
        await element.click();
        await this.page.keyboard.down("ArrowDown");
        await this.page.keyboard.press("Enter");
      }
    }
  }

  async optionalFillDropdown(locator: string, value?: any) {
    if (value !== undefined && value !== null && value !== "") {
      const element = this.page.locator(locator);
      await element.waitFor({
        state: "visible",
      });
      await element.fill(value);
      await this.page.keyboard.press("Enter");
    }
  }

  async fillDropdownFirstOption(locator: string) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.clear();
    await element.click();
    await this.page.keyboard.down("ArrowDown");
    await this.page.keyboard.press("Enter");
  }

  async fillDropdownFirstOptionIfVisible(locator: string) {
    const element = this.page.locator(locator);
    let visible = await element.isVisible();

    if (visible) {
      await element.clear();
      await element.click();
      await this.page.keyboard.down("ArrowDown");
      await this.page.keyboard.press("Enter");
    }
  }

  async fillDropdown(locator: string, value?: any) {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.fill(value);
    await this.page.keyboard.press("Enter");
  }

  async scroll(_direction: string) {
    _direction = "down";

    if ((_direction = "up")) {
      window.scrollBy(0, -document.body.scrollHeight);
    } else {
      window.scrollBy(0, document.body.scrollHeight);
    }
  }
  async scrollDown(): Promise<void> {
    await this.page.evaluate(() => {
      window.scrollBy(0, window.innerHeight);
    });

        // await this.page.evaluate((scrollValue) => {
        //     window.scrollBy(0, scrollValue);
        // }, value);
  }

  async selectAction(action: string) {
    await this.waitAndClick(this.Elements.actionsBtn);
    await this.page
      .locator(this.Elements.actionsDropDown)
      .locator("(//*[contains(text(),'" + action + "')])[1]")
      .click();
  }

  getTodayDate(_dateElement: string): string {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0"); // Los meses comienzan desde 0
    const year = today.getFullYear();

    if (_dateElement === "d") {
      return day;
    } else if (_dateElement.toString() === "m") {
      return month;
    } else if (_dateElement.toString() === "y") {
      return year.toString();
    }

    return `${year}-${month}-${day}`;
  }

  getMonthFromOffset(offset: number): string {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const today = new Date();
    const currentMonthIndex = today.getMonth(); // 0-based index
    const newMonthIndex = (currentMonthIndex + offset + 12) % 12; // Ensure it wraps around
    return months[newMonthIndex];
  }

  async selectMonth(month: string) {
    let newMonth = month.toLocaleUpperCase().substring(0, 3);
    await this.waitAndClick(`//span[contains(text(),"${newMonth}")]`);
  }

  async waitForTimeout(timeout: number) {
    await this.page.waitForTimeout(timeout);
  }

  async getValue(locator: string): Promise<any> {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    const value = await element.inputValue();
    return value;
  }

  async haveClass(locator: string, className: string): Promise<boolean> {
    const element = this.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    const classList = await element.getAttribute("class");
    return classList ? classList.split(" ").includes(className) : false;
  }

  async confirmResult(
    locator: string,
    message: string = "Se encontraron resultados."
  ): Promise<void> {
    await this.page.waitForTimeout(5000);
    const results = await this.page.locator(locator).count();

    if (results > 0) {
      console.log(message);
    } else {
      console.log("No se encontraron resultados.");
    }
  }

async clickIfVisibleWithTimeOut(locator: string, timeoutMs: number) {
  const startTime = Date.now();

  while (Date.now() - startTime < timeoutMs) {
    if (await this.isVisible(locator)) {
      const element = this.page.locator(locator);
      await element.click();
      break;
    }

    await this.page.waitForTimeout(500);
  }
}



}
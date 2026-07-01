import BasePage from "./basepage";

export default class Filter extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.options = ".product_sort_container"; // locator
    }

    async filterpage(value = "lohi") {
        const locator = this.page.locator(this.options);
        await locator.waitFor({ state: "visible", timeout: 20000 });
        await locator.selectOption({ value: 'lohi' });
    }
}

// we are creating base page to help other page classes 
//every other page class will expend this class. the click.fill, will be wrapped  in wait for till the state is visible  fr element to be attached to the frontend/DOM before it is actcally clickable also we will define explit wait here once so that another page class or text class has to ever think about it.
//this base page class centralixzed the all the browser acton so that they are implemented once and use every where.
//without base class you will write await this.usernameInput.waitfor({state:visible}) await this.usernameInput.fill()
//withn base calss you will write only 
// class Basepage{
//     constructor(){

//     }
//     async click(){
//         // await this.usernameInput.waitfor({state:visible}) await this.usernameInput.fill()
//     }
// }

//the main reason the base page exist in the form is it makes it reuseable, maintaniable,consistent,and redule test flakyless


class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto(path = '/') {
        await this.page.goto(path);
    }
    async waitForpageLoad() {
        await this.page.waitForLoadState('networkidle')
    }
    async click(locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    async fill(locator, text) {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(text);
    }

    async getText(locator, text) {
        await locator.waitFor({ state: 'visible' });
        return (await locator.textContent()).trim() ?? '';
    }

    async isVisible(locator, timeout = 5000) {
        try {
            await locator.waitFor({ state: 'visible', timeout })
            return true;
        } catch {
            return false;
        }
    }
}
module.exports = BasePage;
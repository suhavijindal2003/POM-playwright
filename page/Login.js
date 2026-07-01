import BasePage from "./basepage";

export default class Login extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.username = "Username"; //placeholder
        this.password = "Password";//placeholder
        this.loginbtn = "#login-button"//locator
        this.menuBtn = "#react-burger-menu-btn"; //burger menu button
        this.logoutLink = "#logout_sidebar_link"; //logout link
    }
    // async navigate(){
    //     await this.goto('/login');
    //     await this.waitForpageLoad();
    //     // await this.page.goto('https://www.saucedemo.com/');
    // }
    async navigate() {
        await this.page.goto('/');
    }
    async login(user, pass) {
        await this.page.getByPlaceholder(this.username).fill(user);
        await this.page.getByPlaceholder(this.password).fill(pass);
        await this.page.locator(this.loginbtn).click();
    }

    async logout() {
        await this.click(this.page.locator(this.menuBtn));
        await this.click(this.page.locator(this.logoutLink));
    }

}
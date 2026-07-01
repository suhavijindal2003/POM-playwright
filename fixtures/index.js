const { test: base, expect } = require('@playwright/test');
import Login from '../page/Login';
import Filter from '../page/Filter';
const test = base.extend({
    LoginFixture: async ({ page }, use) => {
        const login = new Login(page);
        await login.navigate();
        await use(login);
    },
    FilterFixture: async ({ page }, use) => {
        const filter = new Filter(page);
        await use(filter);
    }

});

module.exports = { test, expect }


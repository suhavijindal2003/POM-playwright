const { test, expect } = require('../fixtures/index');
import fs from 'fs';
import path from 'path';
import Login from '../page/Login';
// import LoginFixture from '../fixtures/index'
const users = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, '../data/logindata.json'), 'utf-8')
);


for (const user of users) {
    test(`Login with ${user.username}`, async ({ LoginFixture, page }) => {
        await LoginFixture.login(user.username, user.password);
        await expect(page.getByText('Swag Labs')).toBeVisible({ timeout: 60000 })
        await expect(page.getByText('Swag Labs')).toHaveText("Swag Labs")
        console.log(user.username, " Login sucessfully");



    });
}

// for (const user of users) {
//     test(`Login with ${user.username}`, async ({ page }) => {
//         const login = new Login(page);
//         await login.navigate();
//         await login.login(user.username, user.password);
//         await expect(page.getByText('Swag Labs')).toBeVisible({ timeout: 60000 })
//         await expect(page.getByText('Swag Labs')).toHaveText("Swag Labs")
//         console.log(user.username, " Login sucessfully");



//     });
// }


// test(`Login`, async ({ page }) => {
//     const login = new Login(page);
//     await login.navigate();
//     await login.login("standard_user", "secret_sauce");
//     await expect(page.getByText('Swag Labs')).toBeVisible({ timeout: 60000 })
//     await expect(page.getByText('Swag Labs')).toHaveText("Swag Labs")
//     console.log(" Login sucessfully");



// });
// const { test, expect } = require('../fixtures/index');
// import fs from 'fs';
// import path from 'path';

// const users = JSON.parse(
//     fs.readFileSync(path.resolve(__dirname, '../data/logindata.json'), 'utf-8')
// );

// for (const user of users) {
//     test(`Login, filter and Logout with ${user.username}`, async ({ LoginFixture, FilterFixture, page }) => {
//         // Login
//         await LoginFixture.login(user.username, user.password);
//         await expect(page.getByText('Swag Labs')).toBeVisible({ timeout: 60000 });
//         console.log(user.username, " Logged in successfully");

//         // filter
//         await FilterFixture.filterpage();
//         console.log("Filter applied")

//         // Logout
//         await LoginFixture.logout();
//         await expect(page.locator('[data-test="login-button"]')).toBeVisible({ timeout: 60000 });
//         console.log(user.username, " Logged out successfully");
//     });
// }

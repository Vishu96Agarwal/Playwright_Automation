const {test,expect}= require('@playwright/test');

test('Locators',async({page}) => {

    await page.goto('https://demoblaze.com/index.html');
    await page.click('id =login2');
    await page.fill('#loginusername','pavanol');
    await page.fill('#loginpassword','test@123');

    await page.click("//button[normalize-space()='Log in']");

    let logout = await page.locator('id=logout2');
    await expect('logout').toBeVisible();
    await page.close();

});

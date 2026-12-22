const {test,expect} = require('@playwright/test');

test('Radio Button',async({page}) => {
  
await page.goto('https:itera-qa.azurewebsites.net/home/automation');
 
await page.locator('//input[@value="Female"]').check();
await expect(await page.locator('//input[@value="Female"]')).toBeChecked();
await expect(await page.locator('//input[@value="Female"]')).isChecked().toBeTruthy();
await expect(await page.locator('//input[@value="Male"]')).isChecked().toBeFalsy();

await page.waitForTimeout(2000);
await page.close();
});
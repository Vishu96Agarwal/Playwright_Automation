const {test,expect} = require('@playwright/test');

test('Input Box',async({page}) => {
  
await page.goto('https:itera-qa.azurewebsites.net/home/automation');
await expect(await page.locator('//input[@id="name"]')).toBeVisible();
await expect(await page.locator('//input[@id="name"]')).toBeEmpty();
await expect(await page.locator('//input[@id="name"]')).toBeEditable();
await expect(await page.locator('//input[@id="name"]')).toBeEnabled();

// await page.fill('//input[@id="name"]','John');
await page.locator('//input[@id="name"]').fill('John');
await expect(await page.locator('//input[@id="name"]')).toHaveValue('John');
await page.waitForTimeout(2000);

await page.close();
});
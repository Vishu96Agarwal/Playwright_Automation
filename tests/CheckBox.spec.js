const {test,expect} = require('@playwright/test');

test('Check Box',async({page}) => {
  
await page.goto('https:itera-qa.azurewebsites.net/home/automation');
 
await page.locator('//input[@id="monday" and @type="checkbox"]').check();
await expect(await page.locator('//input[@id="monday" and @type="checkbox"]')).toBeChecked();
await expect(await page.locator('//input[@id="monday" and @type="checkbox"]')).isChecked().toBeTruthy();
await expect(await page.locator('//input[@id="tuesday" and @type="checkbox"]')).isChecked().toBeFalsy();


// Multiple CheckBoxex
const checkboxex=[
    await page.locator('//input[@id="monday" and @type="checkbox"]'),
    await page.locator('//input[@id="tuesday" and @type="checkbox"]'),
    await page.locator('//input[@id="wednesday" and @type="checkbox"]'),
    await page.locator('//input[@id="thursday" and @type="checkbox"]')

]

for(const locators of checkboxex){ // select multiple and check the checkboxes
    await page.locator(locators).check();
}

await page.waitForTimeout(2000);

for(const locators of checkboxex){ // select multiple and uncheck the checkboxes
    if(await page.locator(locators).isChecked()){
    await page.locator(locators).uncheck();
}}


await page.waitForTimeout(2000);
await page.close();
});
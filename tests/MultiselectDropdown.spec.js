const {test, expect} = require('@playwright/test');

test('Multiselect Dropdown', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');


  // select multiple options in dropdown
await page.selectOption('#color', ['orange', 'black']); 

//Assertions 
// Check number of options Approch1
const options = page.locator('#color option');
await expect.soft(options). toHaveCount(5);

// Check number of options Approch2
const optionsarray = await page.$$('#color option');
await expect.soft(await optionsarray.length).toBe(5);

// Check the presence of option in dropdown Approch1
const optioncontent = page.locator('#color option');
await expect.soft(optioncontent).toContainText(['Orange', 'Black']);
});
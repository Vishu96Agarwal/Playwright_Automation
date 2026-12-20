const {test,expect} = require('@playwright/test');


test('Home Page',async({page}) => {
  
await page.goto('https://demoblaze.com/index.html');
const PageTitle = await page.title();

await expect(PageTitle).toBe('STORE');
await expect(page).toHaveURL('https://demoblaze.com/index.html');
await page.close();

});
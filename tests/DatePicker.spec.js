const {test, expect} = require('@playwright/test');

test('Alerts', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
// await page.fill('#datePicker','03/15/2024');

// date picker
const year ='2024';
const month ='March';
const date ='15';       

await page.click('#datepicker');
await page.waitForTimeout(2000);

while(true){

    // const mon = await page.locator('.ui-datepicker-month').textContent();
    // const year = await page.locator('.ui-datepicker-year').textContent();
    const monthyear = await page.locator('.ui-datepicker-title').textContent();
    const [mon,yr] = monthyear.split(' ');
    if(mon === month && yr === year){
        break;
    }
    await page.click('.ui-datepicker-next');
}
//date selection using loop
// const dates = await page.$$("//a[@class='ui-state-default']");
// for (const dt of dates){
//     if(await dt.textContent() === date){
//         await dt.click();
//         break;
//     }
// }

// Selct date without loop 
await page.click(`//a[@class='ui-state-default' and text()='${date}']`);

await page.waitForTimeout(2000);
  
});
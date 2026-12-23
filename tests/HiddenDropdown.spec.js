const {test, expect} = require('@playwright/test'); 

test('Hidden Dropdown', async ({ page }) => {


await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await page.fill("[name= 'username']",'Admin');
await page.fill("[name= 'password']",'admin123');

await page.click("[type='submit']");

await page.click("//span[normalize-space()='PIM']");
await page.click("//div[6]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]");

await page.waitForTimeout(3000);
const options = await page.$$("//div[@role='listbox']//span");

for(const option of options){
    const jobtitle = await option.textContent();
    if(jobtitle === 'Software Engineer'){
        await option.click();
        break;
}
}

});

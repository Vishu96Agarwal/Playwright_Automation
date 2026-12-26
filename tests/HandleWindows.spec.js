const {test,expect,chromium}=require('@playwright/test');

test('Handle Windows', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const Page1 = await context.newPage();
    const Page2 = await context.newPage();

    const allPages = context.pages();
    console.log('No. of Pages', allPages.length);

    await Page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(Page1).toHaveTitle('OrangeHRM');

    await Page2.goto('https://orangehrm.com/');
    await expect(Page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

})
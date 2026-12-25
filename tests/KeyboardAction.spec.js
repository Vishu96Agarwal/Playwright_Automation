const {test,expect}=require('@playwright/test');

test('Keyboard Actions', async({page})=>{

    await page.goto('https://gotranscript.com/text-compare');

    await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill("Welcome to Automation");

    //Control + A - Select All
    await page.keyboard.press('Meta+A');

    //Control+C - Coply text
    await page.keyboard.press('Meta+C');

    //Tab - switch to text box
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    //Control+V Paste text
    await page.keyboard.press('Meta+V');

    await page.waitForTimeout(5000);
    



});
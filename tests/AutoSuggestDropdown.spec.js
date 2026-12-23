const {test,expect} = require('@playwright/test');

test('Auto Suggest Dropdown',async({page}) => {


    await page.goto('https://www.redbus.in');
    await page.fill('#src','New Delhi');

    await page.waitForSelector("//li[contains(@class,'sc-iwsKbI')]/div/text[1]");

    const cityoptions = await page.$$('//li[contains(@class,"sc-iwsKbI")]/div/text[1]');

    for(const options of cityoptions){
        const value= await options.textContent();
        if(value=='Anand Vihar'){
            await options.click();
            break;
        }
    }
    await page.waitForTimeout(2000);
});
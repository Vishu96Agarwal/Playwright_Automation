const {test,expect} = require('@playwright/test');

test('dropdown', async({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Multiple ways to select dropdowns
    await page.locator('#country').selectOption({label: 'India'});
    await page.locator('#country').selectOption('India');
    await page.locator('#country').selectOption({value: 'uk'});
    await page.locator('#country').selectOption({index: 1});
    await page.selectOption('#country','India');


    // Assertions
    // Check the number of options in dropdown Approach1

    const options = await page.locator('#country option');
    await expect.soft(options).toHaveCount(10);

    // Check the number of options in dropdown Approach2
    const optionsarray = await page.$$('#country option');
    await expect.soft(await optionsarray.length).toBe(10);

// Check the presence of option in dropdown Approach1

//     const optioncontent = await page.locator('#country option').allTextContents();
//    await expect.soft(optioncontent).toContainText(['India']);
const optioncontent = page.locator('#country option');
await expect.soft(optioncontent).toContainText(['India']);
    //await expect.soft(optioncontent).toHaveText([ 'India', 'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Brazil']);
    
   // Check the presence of option in dropdown Approach2
   const optioncontentarray = await page.$$('#country option');
   let status = false;
   for(const option of optioncontentarray){
    const text = await option.textContent();
    if(text === 'India'){
        status = true;
        break;
    }
    }

    await page.waitForTimeout(2000);
    await page.close();



})
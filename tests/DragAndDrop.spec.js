const {test,expect} = require('@playwright/test');

test( 'Drag and Drop ',async({page})=>{

    await page.goto('');

    const source = await page.locator();
    const target = await page.locator();

    // Approach 1
    await source.hover();
    await page.mouse.down();

    await target.hover();
    await page.mouse.up();
    
    await page.waitForTimeout(5000);
    

    // Approach 2
    await source.dragTo(target);
    await page.waitForTimeout(5000);


});
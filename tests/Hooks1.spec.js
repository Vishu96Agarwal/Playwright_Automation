const {test,expect} = require('@playwright/test');

  test('Home Page',async({page})=>{

    await page.goto('https://demoblaze.com/index.html');

//Login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('loginpassword').fill('test@123');
    await page.locator('//button[normalize-space()="Log in"]').click();

    // homepage

   const products = await page.$$('.hrefch');
    expect (products).toHaveLength(9);

    // logout

    await page.locator('#logout2').click();
});

test('Add to cart',async({page})=>{

    await page.goto('https://demoblaze.com/index.html');

//Login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('loginpassword').fill('test@123');
    await page.locator('//button[normalize-space()="Log in"]').click();

    //Add Product To cart

    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
    await page .locator('//a[normalize-space()="Add to cart"]').click();

    //Dailog Handler

    page.on('dailog',async dialog =>{
        await expect(dialog.message()).toContain('Product added.');
        await dialog.accept();
    })

    // logout

    await page.locator('#logout2').click();
});
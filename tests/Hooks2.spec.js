const {test,expect} = require('@playwright/test');

let page;
test.beforeEach(async({browser})=>{

page = await browser.newPage();

 await page.goto('https://demoblaze.com/index.html');

//Login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.locator('//button[normalize-space()="Log in"]').click();
});


test.afterEach(async()=>{

    // logout
    await page.locator('#logout2').click();
});

 // homepage
  test('Home Page',async()=>{

   const products = await page.$$('.hrefch');
    expect (products).toHaveLength(9);
});

  //Add Product To cart
    test('Add to cart',async()=>{

    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
    await page .locator('//a[normalize-space()="Add to cart"]').click();

    //Dailog Handler
    page.on('dailog',async dialog =>{
        await expect(dialog.message()).toContain('Product added.');
        await dialog.accept();
    })
});
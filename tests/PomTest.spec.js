const { CartPage } = require("../Pages/CartPage");
const { HomePage } = require("../Pages/HomePage");
const { LoginPage } = require("../Pages/LoginPage");
const {test,expect}=require('@playwright/test');

test('Test Login',async ({page})=>{

    //login
    const login = new LoginPage(page);
    await login.gotologin_page();
    await login.login('pavanol','test@123');
    await page.waitForTimeout(3000);

    //HomePage
    const Homepage=new HomePage(page);
    await Homepage.addtocart('Nexus 6');
    await page.waitForTimeout(5000);
    await Homepage.gotocart();

    //Cart
    const cart = new CartPage(page);
    const status= await cart.checkproductsincart('Nexus 6');
    await page.waitForTimeout(5000);
    expect(await status).toBe(true);

});


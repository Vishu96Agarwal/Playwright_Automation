const {test,expect} = require('@playwright/test');

test('Assertion',async({page}) => {

await page.goto('https://demo.nopcommerce.com/register');
await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

await expect(page).toHaveTitle('nopCommerce demo store. Register');

const logo = await page.locator('.header-logo');
await expect(logo).toBeVisible();

const searchbox = await page.locator('#small-searchterms');
await expect(searchbox).toBeVisible();
await expect(searchbox).toBeEnabled();

const maleradiobutton = await page.locator('#gender-male');
await maleradiobutton.click();
await expect(maleradiobutton).toBeChecked();

const newslettercheckbox = await page.locator('#Newsletter');
await expect(newslettercheckbox).not.toBeChecked(); 

const regbutton = await page.locator('#register-button');
await expect(regbutton).toHaveAttribute('type', 'submit');

await expect(await page.locator('.page-title-h1')).toHaveText('Register');

await expect(await page.locator('.page-title-h1')).toContainText('Reg');

const email = await page.locator('#Email');
await email.fill('test@demop.com');
await expect(email).toHaveValue('test@demop.com');

const options= await page.locator('select[name="DateOfBirthDay"] option');
await expect(options).toHaveCount(32);



});
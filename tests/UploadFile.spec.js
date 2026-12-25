const {test,expect} = require('@playwright/test');

// Upload only Single File 
test('Upload Files', async({page})=>{

await page.goto('https://www.foundit.in/');

await page.waitForSelector('.mqfihd-upload');
await page.locator('.mqfihd-upload').click();

await page.locator('#file-upload').setInputFiles('// Path of file');
await page.waitForTimeout(5000);
});
//Upload Multiple files
// To run specific Test use .only or .skip on all other tests

test.only('Upload Files', async({page})=>{

await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

//await page.waitForSelector('#FilesToUpload');
//await page.locator('#FilesToUpload').click();

await page.locator('#FilesToUpload').setInputFiles(['// Path of 1st file',
                                                    '//Path of 2nd File' ]);
await page.waitForTimeout(5000);

//Remove Files
await page.locator('#FilesToUpload').setInputFiles([ ]);
await page.waitForTimeout(5000);



});
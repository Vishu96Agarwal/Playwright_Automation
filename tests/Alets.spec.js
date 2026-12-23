const {test, expect} = require('@playwright/test');

test.skip('Alerts with Ok', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Handle alert
  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
await expect(dialog.type()).toBe('alert');
    await expect(dialog.message()).toBe('I am an alert box!');
    await dialog.accept();
  });

  await page.click("(//button[normalize-space()='Simple Alert'])");
  await page.waitForTimeout(5000);
 });

  test.skip('Confirmation Dialog Alert with confirmation of cancel and  Ok', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Handle alert
  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
await expect(dialog.type()).toContain('confirm');
    await expect(dialog.message()).toBe('Press a button');
    await dialog.accept(); // to accept the alert
    // await dialog.dismiss(); // to cancel the alert
    });
 

  await page.click("(//button[normalize-space()='Confirm Box'])");
  await expect(await page.locator("//p[@id='demo']")).toHaveText('You pressed OK!');

  await page.waitForTimeout(5000);
});

test('Prompt Dialog', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Handle alert
  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
await expect(dialog.type()).toContain('prompt');
    await expect(dialog.message()).toBe('Please enter your name:');
    await expect(dialog.defaultValue()).toContain('Harry Potter');

    await dialog.accept('John'); // to accept the alert
    // await dialog.dismiss(); // to cancel the alert
    });
 

  await page.click("(//button[normalize-space()='Prompt Alert'])");
  await expect(await page.locator("//p[@id='demo']")).toHaveText('Hello John! How are you today?');

  await page.waitForTimeout(5000);
});
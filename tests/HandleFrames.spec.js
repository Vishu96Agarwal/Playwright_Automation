const{test,expect}=require('@playwright/test');

test('Handle Frames',async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // total frames

    const framecount = await page.frames();
    console.log('Total Frames:',framecount.length);

    // switch to frame by name
    // const frame1 = page.frame({name:'myframe1'});
    // await frame1.locator('//input[@id="mytext1"]').fill('Hello Frame 1');
    // await page.waitForTimeout(2000);

    // switch to frame by url
    const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});

    await page.waitForTimeout(5000);
    await frame1.fill("[name='mytext1']", 'Hello Frame 1');
    await page.waitForTimeout(2000);

});
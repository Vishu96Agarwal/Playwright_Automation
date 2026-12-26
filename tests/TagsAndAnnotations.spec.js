const {test,expect, chromium} = require('@playwright/test');

//@sanity represents tags
//only is used for specific test execution
test.only('Test 1@sanity', async({page})=>{

    console.log('Testing 1..........')
})


//skip is used to skip the particular test
test.skip('Test 2', async({page})=>{

    console.log('Testing 2..........')
})

// conditional skip
test('Test 3', async({page,browserName})=>{

    console.log('Testing 3..........')
    if(browserName==chromium){
        test.skip();
    }
})

//Fixme annotation test gets skipped in this also
test('Test 4', async({page})=>{
    test.fixme();
    console.log('Testing 4..........')
})

//Fail
test.skip('Test 5', async({page})=>{
    test.fail();
    console.log('Testing 5..........')
    expect(1).toBe(1);
})

//slow annotation makes the timeout time 3 times
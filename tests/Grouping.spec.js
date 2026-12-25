const {test,expect} = require('@playwright/test');


test.beforeAll(async()=>{
    console.log('Before All Testing .........')
})
test.afterAll(async()=>{
    console.log('After All Testing .........')
})

test.beforeEach(async()=>{
    console.log('Before each Testing .........')
})

test.afterEach(async()=>{
    console.log('After each Testing .........')
})
test.describe('Group 1',()=>{

    test('Test 1',async({page})=>{
        console.log('Testing 1.......')
    })

     test('Test 2',async({page})=>{
        console.log('Testing 2.......')
    })
});

test.describe('Group 2',()=>{

    test('Test 3',async({page})=>{
        console.log('Testing 3.......')
    })

     test('Test 4',async({page})=>{
        console.log('Testing 4.......')
    })
});
const {test,expect}=require('@playwright/test');

test('Table',async({page}) => {
  
await page.goto('https://testautomationpractice.blogspot.com/');

const table = await page.locator('productTable');

// Total number of Rows and Columns 

const rowcount = await table.locator('tbody tr').count();
console.log('Total Rows:',rowcount);

const columncount = await table.locator('thead tr th').count();
console.log('Total Columns:',columncount);

await expect(rowcount).toBe(4);
await expect(columncount).toBe(4);

await expect(await page.locator('//table[@class="table table-striped"]')).toBeVisible();
await expect(await page.locator('//table[@class="table table-striped"]')).toHaveCount(1);


// Select Checkbox in Table
// const matchrow = row.filter({
//     has: page.locator('id'),
//     hasText: 'Product 4'

// })

// matchrow.locator('input[type="checkbox"]').check();

//Select multiple options 

await selectCheckboxInTable(row, page, 'Product 1');
await selectCheckboxInTable(row, page, 'Product 3');            


await page.waitForTimeout(2000);    

});

async function selectCheckboxInTable(rows, page,name) {
    const matchrow = row.filter({
    has: page.locator('id'),
    hasText: name

})

matchrow.locator('input[type="checkbox"]').check();
}
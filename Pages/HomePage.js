exports.HomePage =
class HomePage {
    constructor(page) {
        this.page = page;
        this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
        this.addtocartbtn = '//a[normalize-space()="Add to cart"]';
        this.cart = '#cartur';
    }

    async addtocart(productname) {
        const productlist = await this.page.$$(this.productList);

        for (const product of productlist) {
            if (productname === (await product.textContent()).trim()) {
                await product.click();
                break;
            }
        }

        this.page.once('dialog', async dialog => {
            if (dialog.message().includes('added')){
            await dialog.accept();
            }
        });
        await this.page.locator(this.addtocartbtn).click();
    }

    async gotocart() {
        await this.page.locator(this.cart).click();
    }
}

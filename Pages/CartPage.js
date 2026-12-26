exports.CartPage=
class cartPage{
    constructor(page){
        this.page = page;
        this.noofproducts =' //tbody[@id="tbodyid"]/tr/td[2]';
    }

    async checkproductsincart(productname){
        const productsincart= await this.page.$$(this.noofproducts);
        for(const product of productsincart){
            if (productname===await product.textContent()){
                return true;
                    break;
            }
        }
    }
}
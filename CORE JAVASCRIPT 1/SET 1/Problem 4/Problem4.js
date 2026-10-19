console.log("************************************");
console.log("*** ONLINE SHOPPING CART PROGRAM ***");
console.log("************************************");

const Product = 
{
    productName : "Chocolate Wafer",
    productPrice : 50,
    productQuantity : 5,

    CalculateSubTotal(productPrice, productQuantity)
    {
        return productPrice * productQuantity;
    },

    ComputeDiscount(productPrice, productQuantity)
    {
        return (10/100) * this.CalculateSubTotal(productPrice, productQuantity);    
    },

    ComputeFinalPrice(productPrice, productQuantity)
    {
        const subTotal = this.CalculateSubTotal(productPrice, productQuantity);
        const discount = this.ComputeDiscount(productPrice, productQuantity);
        return subTotal - discount;
    }
};

console.log("--- SHOPPING CART SUMMARY ---");
console.log("-----------------------------");

console.log(`Product Name: ${Product.productName}`);
console.log(`Product Quantity: ${Product.productQuantity}`);
console.log(`Product Price: ${Product.productPrice}`);

const subTotal = Product.CalculateSubTotal(50, 5);
console.log(`Original Subtotal: ${subTotal}`);

const discount = Product.ComputeDiscount(50, 5);
console.log(`Discount Amount: ${discount}`);

const finalPrice = Product.ComputeFinalPrice(50, 5);
console.log(`Final Price: ${finalPrice}`);


module.exports = Product;
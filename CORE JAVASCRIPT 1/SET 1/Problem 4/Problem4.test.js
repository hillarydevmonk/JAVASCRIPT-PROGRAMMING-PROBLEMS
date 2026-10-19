const Product = require('./Problem4');

describe('test all the functions contained in the object literal of Problem 4', () => 
{
    test('test Product.CalculateSubTotal() function', () =>{
        const result = Product.CalculateSubTotal(50, 5);
        expect(result).toBe(250);
    });

    test('test Product.ComputeDiscount() function', () =>{
        const result = Product.ComputeDiscount(50, 5, 0.1);
        expect(result).toBe(25);
    });

    test('test Product.ComputeFinalPrice() function', () =>{
        const result = Product.ComputeFinalPrice(50, 5);
        expect(result).toBe(225);
    })
});

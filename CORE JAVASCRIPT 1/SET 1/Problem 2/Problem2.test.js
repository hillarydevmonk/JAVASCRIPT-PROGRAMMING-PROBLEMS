const CalculateTipAmount = require('./Problem2');
const CalculateGrandTotalBillWithTip = require('./Problem2');
const CalculateFriendsShareOfBill = require('./Problem2');

describe('test all functions in Problem 2', () =>
{
    test('test CalculateTipAmount() function by multiplying 0.1 by 100', () => 
    {
        expect(CalculateTipAmount(100, 0.1));
    })

    test('test CalculateTipAmount() function by multiplying 0.1 by "bill" to return undefined', () => 
    {
        expect(CalculateTipAmount(100, "bill")).toBeUndefined();
    })

    test('test CalculateGrandTotalBillWithTip() function by adding 10 to 100', () => 
    {
        expect(CalculateGrandTotalBillWithTip(100, 10));
    })

    test('test CalculateFriendsShareOfBill() function by dividing 110 by 5', () => 
    {
        expect(CalculateFriendsShareOfBill(110, 5));
    })
});

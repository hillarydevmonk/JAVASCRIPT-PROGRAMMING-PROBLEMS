const CalculateTotalLitresOfFuel = require('./Problem1');
const CalculateTotalFuelCost = require('./Problem1');

describe('test all functions in Problem 1', () => 
{
    test('test CalculateTotalLitresOfFuel() function by multiplying 0.02 by 300', () => 
    {
        expect(CalculateTotalLitresOfFuel(0.02, 300))
    })

    test('test CalculateTotalLitresOfFuel() function by multiplying 0.02 by "fuel" to return undefined', () => 
    {
        expect(CalculateTotalLitresOfFuel(0.02, "fuel")).toBeUndefined();
    })

    test(' test CalculateTotalFuelCost() function by dividing 300 by 0.02 multiplied by 150', () =>
    {
        expect(CalculateTotalFuelCost(300, 0.02, 150))
    })

    test(' test CalculateTotalFuelCost() function by multiplying 0.02 by  by "fuel" to return undefined', () =>
    {
        expect(CalculateTotalFuelCost(300, 0.02, "fuel")).toBeUndefined();
    })
});
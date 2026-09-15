const CalculateCelsuisToKelvinAndFarenheit = require('./Problem3');
const CalculateKelvinToCelsiusAndFarenheit = require('./Problem3');
const CalculateFarenheitToCelsiusAndKelvin = require('./Problem3');

describe('Test all temperature conversion functions in Problem 3', () => 
{
    test('test CalculateCelsiusToKelvinAndFarenheit() function ', () =>{
        expect(CalculateCelsuisToKelvinAndFarenheit(36));
    })

    test('test CalculateKelvinToCelsiusAndFarenheit() function', () =>{
        expect(CalculateKelvinToCelsiusAndFarenheit(36));
    })

    test('test CalculateFarenheitToCelsiusAndKelvin() function', () =>{
        expect(CalculateFarenheitToCelsiusAndKelvin(36));
    })
});
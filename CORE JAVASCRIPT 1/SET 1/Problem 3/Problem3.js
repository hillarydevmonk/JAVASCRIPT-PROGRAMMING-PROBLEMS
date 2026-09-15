console.log("*************************************");
console.log("*** TEMPERATURE CONVERTER PROGRAM ***");
console.log("*************************************");

const temperatureUnitValue = 36;


function CalculateCelsiusToKelvinAndFarenheit(temperatureUnitValue)
{
    if (isNaN (temperatureUnitValue))
    {
        return;
    }

    const celsiusToKelvin = temperatureUnitValue + 273.15;
    const celsiusToFarenheit = (temperatureUnitValue * 1.8) + 32;

    return [celsiusToKelvin.toFixed(2), celsiusToFarenheit.toFixed(2)];
}

function CalculateKelvinToCelsiusAndFarenheit(temperatureUnitValue)
{
    if(isNaN (temperatureUnitValue))
    {
        return;
    }

    const kelvinToCelsius = temperatureUnitValue - 273.15;
    const kelvinToFarenheit = (temperatureUnitValue - 273.15) * 9/5 + 32;

    return [kelvinToCelsius.toFixed(2), kelvinToFarenheit.toFixed(2)];
}

function CalculateFarenheitToKelvinAndCelsius(temperatureUnitValue)
{
    if(isNaN (temperatureUnitValue))
    {
        return;
    }

    const farenheitToCelsius = (5/9 * (temperatureUnitValue - 32));
    const farenheitToKelvin = 5/9 * (temperatureUnitValue - 32) + 273.15;

    return [farenheitToCelsius.toFixed(2), farenheitToKelvin.toFixed(2)];
}

console.log("--- TEMPERATURE CONVERSION SUMMARY ---");
console.log("Temperature Unit Value: ", temperatureUnitValue);
console.log();

console.log("Celsius to Kelvin and Farenheit:", CalculateCelsiusToKelvinAndFarenheit(temperatureUnitValue));

console.log();

console.log("Kelvin to Celsius and Farenheit:", CalculateKelvinToCelsiusAndFarenheit(temperatureUnitValue));

console.log();

console.log("Farenheit to Celsius and Kelvin:", CalculateFarenheitToKelvinAndCelsius(temperatureUnitValue));


module.exports = CalculateCelsiusToKelvinAndFarenheit;
module.exports = CalculateKelvinToCelsiusAndFarenheit;
module.exports = CalculateFarenheitToKelvinAndCelsius;
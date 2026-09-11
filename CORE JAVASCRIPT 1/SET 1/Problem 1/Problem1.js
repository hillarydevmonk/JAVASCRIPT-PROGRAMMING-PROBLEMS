console.log("------------------------------------");
console.log("--- FUEL COST CALCULATOR PROGRAM ---");
console.log("------------------------------------");

const distanceInKilometres = 300;
const fuelEfficiencyInLitresPer100Km = 0.02;
const fuelPricePerLitre = 150;

function CalculateTotalLitresOfFuel(distanceInKilometres, fuelEfficiencyInLitresPer100Km)
{
    if(isNaN(distanceInKilometres) || isNaN(fuelEfficiencyInLitresPer100Km))
    {
        return;
    }

    return fuelEfficiencyInLitresPer100Km * distanceInKilometres;
}

function CalculateTotalFuelCost(distanceInKilometres, fuelEfficiencyInLitresPer100Km, fuelPricePerLitre)
{
    if(isNaN(distanceInKilometres) || isNaN(fuelEfficiencyInLitresPer100Km) || isNaN(fuelPricePerLitre))
    {
        return;
    }

    return distanceInKilometres * fuelEfficiencyInLitresPer100Km * fuelPricePerLitre;
}

console.log("- TRIP FUEL SUMMARY -");
console.log("Distance in Kilometres: ", distanceInKilometres);
console.log("Fuel Efficiency in Litres per 100 Kilometres: ", fuelEfficiencyInLitresPer100Km);
console.log("Fuel Price per Litre: ", fuelPricePerLitre);
console.log("-----------------------------------------");
console.log("Total Litres of Fuel: ", CalculateTotalLitresOfFuel(0.02, 300), " litres");
console.log("Total Fuel Cost : ", CalculateTotalFuelCost(300, 0.02, 150), " Kshs");

module.exports = CalculateTotalLitresOfFuel;
module.exports = CalculateTotalFuelCost;
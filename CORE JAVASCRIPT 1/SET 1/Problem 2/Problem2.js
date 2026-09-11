console.log("---------------------------------------------------");
console.log("*** RESTAURANT BILL SPLITTER CALCULATOR PROGRAM ***");
console.log("---------------------------------------------------");

const totalBillAmount = 100;
const numberOfPeople = 5;
const tipPercentage = 0.1;

function CalculateTipAmount(totalBillAmount, tipPercentage) {
    if(isNaN(totalBillAmount) || isNaN(tipPercentage)) {
        return;
    }   

    const tipAmount = totalBillAmount * tipPercentage;
    return tipAmount;
}

function CalculateGrandTotalBillWithTip(totalBillAmount, tipAmount) {
    if(isNaN(totalBillAmount) || isNaN(tipAmount)) {
        return;
    }

    const grandTotalBillWithTip = totalBillAmount + tipAmount;
    return grandTotalBillWithTip;
}

function CalculateFriendsShareOfBill(grandTotalBillWithTip, numberOfPeople) {
    if(isNaN(grandTotalBillWithTip) || isNaN(numberOfPeople)) {
        return;
    }
    const friendsShareOfBill = grandTotalBillWithTip / numberOfPeople;
    return friendsShareOfBill;
}

console.log("--- RESTAURANT BILL SUMMARY ---");
console.log("Total Bill Amount: ", totalBillAmount);
console.log("Tip Percentage: ", tipPercentage);
console.log("Number of People: ", numberOfPeople);
console.log("-----------------------------------------");
console.log("Tip Amount: ", CalculateTipAmount(totalBillAmount, tipPercentage));
console.log("Grand Total Bill With Tip: ", CalculateGrandTotalBillWithTip(totalBillAmount, CalculateTipAmount(totalBillAmount, tipPercentage)));
console.log("Friends Share of Bill: ", CalculateFriendsShareOfBill(CalculateGrandTotalBillWithTip(totalBillAmount, CalculateTipAmount(totalBillAmount, tipPercentage)), numberOfPeople));

module.exports = CalculateTipAmount;
module.exports = CalculateGrandTotalBillWithTip;
module.exports = CalculateFriendsShareOfBill;
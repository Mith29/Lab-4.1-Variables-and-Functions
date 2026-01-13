// ------Task-1-------

let firstName = prompt("Enter your firstname");
let lastName = prompt("Enter your lastname");
let fullName = String((lastName + firstName));
function formatFullName(firstName,lastName) {
   firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
   lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1);
  return `${lastName}, ${firstName}`;
}

if(!firstName || !lastName || !firstName.trim() || !lastName.trim()){
    console.log("Invalid input.");
}
else{
   fullName = formatFullName(firstName,lastName);
console.log(fullName);
}

alert(formatFullName(firstName,lastName));


// ----------Task-2--------------
let price = Number(prompt("Enter the price:"));
let quantity = Number(prompt("Enter the quantity:"));
let taxRate = Number(prompt("Enter the taxrate:"));
function calculateTotalCost(price,quantity,taxRate){
    totalCost = (price * quantity) * (1 + taxRate);
    return totalCost;
}
if (!price || !quantity || !taxRate){
    console.log("Invalid Input");
}
else {
calculateTotalCost(price,quantity,taxRate);
console.log(totalCost);
}
alert(calculateTotalCost(price,quantity,taxRate));


// --------Task-3-------------
let age = Number(prompt("Enter your age:"));
let isEmployed = prompt("Are you employed? (yes/no)").toLowerCase() === "yes";


function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return "Eligible for the program.";
  } else if (age > 18 && !isEmployed) {
    return "Conditionally eligible for the program.";
  } else {
    return "Not eligible for the program.";
  }
}
alert(checkEligibility(age, isEmployed));


// ---------Task-4-----------
let price1 = Number(prompt("Enter the price:"));
let quantity1 = Number(prompt("Enter the quantity:"));
let taxRate1= Number(prompt("Enter the taxrate:"));
let discount = Number(prompt("Enter the discount:"));
function calculateTotalCost1(price1,quantity1,taxRate1,discount){
    totalCost1 = ((price1 - discount) * quantity1) * (1 + taxRate1);
    return totalCost1;
}
function calculateTotalCost2(price1,quantity1,taxRate1){
    totalCost2 = (price1 * quantity1) * (1 + taxRate1);
    return totalCost2;
}
if (!price1 || !quantity1 || !taxRate1 || !discount){
    console.log("Invalid Input");
}
else if(discount !== 0){
calculateTotalCost1(price1,quantity1,taxRate1,discount);
console.log(totalCost1);
}
else{
   calculateTotalCost2(price1,quantity1,taxRate1);
   console.log(totalCost2);
}



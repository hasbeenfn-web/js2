//Variables of different data types
let name = "Farhana";        // string
let age = 20;               // number
let isStudent = true;       // boolean
let emptyValue = null;      // null
let notAssigned;            // undefined

console.log(name, age, isStudent, emptyValue, notAssigned);


// Operators
let a = 10;
let b = 3;

console.log(a + b);   // addition
console.log(a - b);   // subtraction
console.log(a * b);   // multiplication
console.log(a / b);   // division
console.log(a % b);   // modulus

console.log(a == "10");   // true (checks value)
console.log(a === "10");  // false (checks value + type)

console.log(a > 5 && b < 5);  // AND
console.log(a < 5 || b < 5);  // OR


//  Check positive or negative
let number = -7;

if (number > 0) {
  console.log("Positive number");
} else if (number < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}


//  Print 1–10, skip 5, stop at 8
for (let i = 1; i <= 10; i++) {

  if (i === 5) {
    continue;   // skip 5
  }

  if (i === 8) {
    break;      // stop at 8
  }

  console.log(i);
}

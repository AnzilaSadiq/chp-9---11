// Question 01

// let city  = prompt("Enter your city name").toLowerCase();
// if(city === "karachi"){
//     document.writeln("Welcome to the city of lights ");
// }else{
//     document.writeln("Welcome to the city");
// }

// Question 02

// let gender = prompt("Enter your gender");

// if(gender === "male"){
//     document.writeln("Good Morning Sir")
// }else if(gender === "female"){
//     document.writeln("Good Morning mam")
// }else{
//     document.writeln("Error")
// }

// Question 03

// let signal = prompt("Enter a signal color");

// if(signal === "red"){
//     document.writeln("Must stop");
// }else if(signal === "yellow"){
//     document.writeln("Ready to move");
// }else{
//     document.writeln("move now");
// }

// Question 04

// let fuel = Number(prompt("Enter your car fuel"));
// if(fuel === 0.25){
//     document.writeln("“Please refill the fuel in your car”")
// }else{
//     document.writeln("No need to refuel")
// }

// Question 05
// a
// let a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

//b
// let b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// c
// let c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c === 14) {
//     alert("condition 4 is true");
// }
// d
// let materialCost = 20000;
// let laborCost = 2000;
// let totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// e
// if(true){
//     alert("True");
// }
// if (false) {
//     alert("False");
// }
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// Question 06

// let sub1 = Number(prompt("Enter marks of Subject 1"));
// let sub2 = Number(prompt("Enter marks of Subject 2"));
// let sub3 = Number(prompt("Enter marks of Subject 3"));

// let totalMarks = Number(prompt("Enter Total Marks"));

// let obtainedMarks = sub1 + sub2 + sub3;
// let percentage = (obtainedMarks / totalMarks) * 100;

// let grade;
// let remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

// Question 07

// let secretNumber = 7;

// let guess = Number(prompt("Guess the secret number (1 to 10)"));

// if (guess === secretNumber) {
//     alert("Bingo!");
// } else {
//     alert("Try again");
// }

// Question 08

// let number = Number(prompt("Enter a number"));

// if (number % 3 === 0) {
//     document.writeln("The number is divisible by 3");
// }else{
//     document.writeln("The number is not divisible by 3");
// }
// Question 09

// let number = Number(prompt("Enter a number"));

// if (number % 2 === 0) {
//     document.writeln("The number is even");
// } else {
//     document.writeln("The number is odd");
// }

// Question 10

// let temperature = Number(prompt("Enter temperature"));

// if (temperature > 40) {
//     document.write("It is too hot outside.");
// } else if (temperature > 30) {
//     document.write("The Weather today is Normal.");
// } else if (temperature > 20) {
//     document.write("Today's Weather is cool.");
// } else if (temperature > 10) {
//     document.write("OMG! Today's weather is so Cool.");
// }

// Question 10

// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let operator = prompt("Enter operation (+, -, *, /, %)");

// if (operator === "+") {
//     document.write(num1 + num2);
// } else if (operator === "-") {
//     document.write(num1 - num2);
// } else if (operator === "*") {
//     document.write(num1 * num2);
// } else if (operator === "/") {
//     document.write(num1 / num2);
// } else if (operator === "%") {
//     document.write(num1 % num2);
// }

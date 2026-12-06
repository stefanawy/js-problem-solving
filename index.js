// Question 1
// var name = prompt("enter the name:");
// var age = prompt("enter your age:");
// var birthYear = 2026 - age;
// console.log("Hello \"" + name + "\"! You are " + age + " years old and you were born around " + birthYear);

// Question 2
// var egp = Number(prompt("enter the amount of money in egp that you want you transfer:"));
// var usd = egp/47.22;
// var eur = egp/54.35;
// var gbp = egp/61.95;
// console.log(egp + " EGP = $ " + usd + " € " + eur + " £ " + gbp );

// Question 3
// var num = Number(prompt("Enter a number:"));
// if (num % 2 === 0)
//{console.log(num + "is even");}
// else
//  {console.log(num + "is odd number");}

// Question 4
// var hour = Number(prompt("enter the hour:"));
// if (hour >= 0 && hour <= 11)
//{console.log("\"Good morning!\"");}
// else if (hour >= 12 && hour <= 17)
//{console.log("\"Good afternoon!\"");}
// else
//{console.log("\"Good evening!\"");}

// Question 5
// var score1 = Number(prompt("Enter first score:"));
// var score2 = Number(prompt("Enter second score:"));
// var score3 = Number(prompt("Enter third score:"));
// var average = (score1 + score2 + score3) / 3;
// var status;
// if (average >= 50)
// { status = "passed";}
// else
// { status = "failed"; }
// console.log("average: " + average + " ,status " + status);

// Question 6
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator:");
// var result;
// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num2 / num1;
//     break;
// }
// console.log(num1 + " " + operator + " " + num2 + " " + "=" + " " + result);

// Question 7
// var num = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     var ans = i * num;
//   console.log(i + " * " + num + " = " + ans); 
// }

// Question 8
// var result = 0;
// for (var i = 2; result <=8; i = 2) {
//     result += i
//       console.log(result);
// }

// Question 9
// var factorial = 1;
// for (var i = 5; i >= 1; i--) {
//   factorial *= i;
// }
// console.log(factorial); 

// Question 10
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);

// Question 11
// var num1 = Number(prompt("Enter num1:"));
// var num2 = Number(prompt("Enter num2:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log(" num1= "+ num1 + ", num2=" + num2);

//Question 12
// var age = Number(prompt("Enter your age:"));
// var ticketInput = prompt("Do you have a ticket?");
// var hasTicket = Boolean(ticketInput === "yes");
// if(age >= 18 || hasTicket == true)
// {
//     console.log("Access granted: " + true);
// }
// else
// {
//     console.log("Access granted: " + false);
// }

//Question 13
// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));
// if (a >= b) {
//     if (a >= c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b >= c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }

// Question 14
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular = 0;
// var overtime = 0;
// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * (rate * 1.5);
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }
// var total = regular + overtime;
// console.log("Regular: " + regular + ", Overtime: " + overtime + ", Total: " + total);

// Question 15
// var weight = Number(prompt("Enter weight:"));
// var height = Number(prompt("Enter height:"));
// var bmi = weight / (height * height);
// var category;
// if (bmi < 18.5) {
//   category = "underweight";
// } else if (bmi <= 24.9) {
//   category = "normal weight";
// } else if (bmi <= 29.9) {
//   category = "overweight";
// } else {
//   category = "obese";
// }
// console.log("BMI: " + bmi + " - " + category);

// Question 16
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;
// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;
// console.log("Subtotal: " + amount + ", Tax: " + tax + ", Discount: " + discount + ", Final: " + finalPrice);

// Question 17
// var currentBalance = 500;
// var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// switch (operation) {
//   case "1":
//     console.log("Your balance is: " + currentBalance);
//     break;
//   case "2":
//     var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     if (withdrawAmount <= currentBalance) {
//       currentBalance -= withdrawAmount;
//       console.log("Withdrew " + withdrawAmount + ". New balance: " +currentBalance);
//     } else {
//       console.log("very much");
//     }
//     break;
//   case "3":
//     var depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance += depositAmount;
//     console.log("Deposited " + depositAmount + ". New balance: " + currentBalance);
//     break;
//   default:
//     console.log("Invalid operation");
// }

// Question 18
// var result;
// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     result += "FizzBuzz ";
//   } else if (i % 3 === 0) {
//     result += "Fizz ";
//   } else if (i % 5 === 0) {
//     result += "Buzz ";
//   } else {
//     result += i + " ";
//   }
// }
// console.log(result);

// Question 19
// var rows = Number(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }
//   console.log(line);
// }


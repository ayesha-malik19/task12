// 1. Total price of items in cart
let item1 = 500;
let item2 = 300;
let item3 = 200;

let total = item1 + item2 + item3;
console.log("Total Price:", total);
// 2. 10% coupon discount
let price = 1000;
let discount = price * 10 / 100;
let finalPrice = price - discount;
console.log("Price after discount:", finalPrice);
// 3. Total bill with 18% tax
let prize = 2000;
let tax = prize * 18 / 100;
let totalBill = prize + tax;
console.log("Total Bill:", totalBill);
// 4. BMI Calculator
let weight = 60;
let height = 1.6;
let bmi = weight / (height * height);
console.log("Your BMI:", bmi);
// 5. Monthly salary after tax
let salary = 50000;
let sal = salary * 10 / 100;
let finalSalary = salary - sal;
console.log("Salary after tax:", finalSalary);
// 6. Average rating from 5 users
let r1 = 4;
let r2 = 5;
let r3 = 3;
let r4 = 4;
let r5 = 5;
let average = (r1 + r2 + r3 + r4 + r5) / 5;
console.log("Average Rating:", average);
// 7. Delivery charge calculator
let orderAmount = 800;
let delivery;

if(orderAmount > 1000){
    delivery = 0;
}else{
    delivery = 100;
}
console.log("Delivery Charge:", delivery);
// 8. Simple Interest Calculator
let P = 10000;
let R = 5;
let T = 2;
let SI = (P * R * T) / 100;
console.log("Simple Interest:", SI);
// 9. Remaining balance after withdraw
let balance = 5000;
let withdraw = 1500;
let remaining = balance - withdraw;
console.log("Remaining Balance:", remaining);
// 10. Minutes to hours converter
let minutes = 130;
let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;
console.log(hours + " hours " + remainingMinutes + " minutes");
//  If-Else Statements  Login system
let username = "admin";
let password = "1234";

if(username === "admin" && password === "1234"){
    console.log("Login Successful");
}else{
    console.log("Login Failed");
}
// 2. Age restriction
let age = 16;

if(age >= 18){
    console.log("Access Allowed");
}else{
    console.log("Access Denied");
}
// 3. Discount system
let order = 220;

if(order > 200){
    console.log("20% Discount");
}else if(order > 100){
    console.log("10% Discount");
}else{
    console.log("No Discount");
}
// 4. Student Grade System
let marks = 75;

if(marks >= 80){
    console.log("Grade A");
}else if(marks >= 60){
    console.log("Grade B");
}else if(marks >= 40){
    console.log("Grade C");
}else{
    console.log("Fail");
}
// 5. Weather Advisory System
let weather = "hot";

if(weather === "hot"){
    console.log("Drink more water");
}else if(weather === "cold"){
    console.log("Wear warm clothes");
}else if(weather === "rainy"){
    console.log("Take an umbrella");
}else{
    console.log("Weather normal");
}

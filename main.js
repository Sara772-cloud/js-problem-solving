// #region Q1: Personalized Greeting => Ask user for their name and age, then display a personalized message using console.log()

// var userName=window.prompt('Please, Enter your name:');
// var userAge=+window.prompt('Please, Enter your age:');

// console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${2026-userAge}`);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q2: Currency Converter => Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95

// var amountOfMoney=+window.prompt("Please, Enter the amount in EGP :");

// var amountInUSD=(amountOfMoney / 47.22).toFixed(2);
// var amountInEUR=(amountOfMoney / 54.35).toFixed(2);
// var amountInGBP=(amountOfMoney / 61.95).toFixed(2);

// console.log(`${amountOfMoney} EGP = $${amountInUSD} USD, €${amountInEUR} EUR, £${amountInGBP} GBP`);

// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q3: Even or Odd Checker => Get a number from user, check if it's even or odd, display result

// var number = + window.prompt("Please, Enter a number :");

// if(number % 2 == 0){
// console.log(`${number} is an even number`);
// }else{
//     console.log(`${number} is an odd number`);
// }

// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q4: Time of Day Greeting => Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
// afternoon!" (12-17), or "Good evening!" (18-23)


// var hour=23;


// if( hour >= 0 && hour <= 11 ){
//     console.log("Good morning!");
// }else if(hour >= 12 && hour <= 17){
//     console.log("Good afternoon!");
// }else if(hour >= 18 && hour <= 23){
//     console.log("Good evening!");
// }else{
//     console.log("Invalid hour!");
// }


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q5: Average Score Calculator => Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)

// var score1= +window.prompt("Please, Enter the score of subject 01 :");
// var score2= +window.prompt("Please, Enter the score of subject 02 :");
// var score3= +window.prompt("Please, Enter the score of subject 03 :");

// var average = ((score1 + score2 + score3 )/3).toFixed(2);

// if(average >= 50){
//     console.log(`Average: ${average}, Status: Pass`);
// }else{
//     console.log(`Average: ${average}, Status: Fail`);
// }


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q6: Get two numbers and an operator (+,-,*,/), perform calculation and display result

// var num01= +window.prompt("Please, Enter number01 :");
// var num02= +window.prompt("Please, Enter number02 :");
// var operator= window.prompt("Please, Enter the operator :");
// var result=0;

// switch (operator) {
//     case '+':
//         result=num01 + num02;
//         console.log(`${num01} + ${num02} = ${result}`);
//         break;
//     case '-':
//         result=num01 - num02;
//         console.log(`${num01} - ${num02} = ${result}`);
//         break;
//     case '/':
//         result=num01 / num02;
//         console.log(`${num01} / ${num02} = ${result}`);
//         break;
//     case '*':
//         result=num01 * num02;
//         console.log(`${num01} * ${num02} = ${result}`);
//         break;
//     default:
//         console.log("Invalid operator!");
//         break;
// }

// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q7: Multiplication Table => Get a number, print its multiplication table from 1 to 10 with formatting

// var num= +window.prompt("Please, Enter a number :");
// var cartona = '';

// for (var i = 1; i <= 10 ;i++) {

//     cartona += `${num} x ${i} = ${ num * i}\n`;
// }
// console.log(cartona);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q8: Even Numbers Printer => Use a for loop to print even numbers from 2 to 10

// var result='';

// for (var i =2 ; i <= 10 ; i+=2) {
//     result+=i;
// }
// console.log(result);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q9: Factorial Calculator => Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps

// var fact=5;
// var result =1;
// for(var i=0 ; i< fact ;i++){
//     result *= (fact-i);  // fact!=fact*(fact-1)*(fact-1)*.. !5= 5 * (5-1) * (5-2) * (5-3) *(5-4)
// }
// console.log(result);



// #endregion 
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q10: Smallest Integer Finder => Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n

// var n=1;
// while(!(n*n >50)){
//     n++
// }

// console.log(n);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q11: Value Swapper => Get two numbers from user, swap their values without using a third variable, display them after swapping

// var num01= +window.prompt("Please, Enter the first number :"); // ex : 15
// var num02= +window.prompt("Please, Enter the second number :"); // ex : 5

// num01 =num01 + num02 ;  // ex : 15 + 5 = 20
// num02 = num01 - num02 ; // ex : 20 - 5 = 15 =num1
// num01 = num01 - num02 ;  // ex : 20 - 15 = 5

// console.log(`After Swapping: num1=${num01}, num2=${num02}`);



// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q12: Movie Access Checker => Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)

// var userAge = +window.prompt("Please, Enter your age :");
// var hasTicket = window.prompt("Do You have the movie tickets ? :");

// var access =(userAge >= 18 || hasTicket === "yes");



// if(userAge >= 18 || hasTicket === "yes"){
//     console.log(`Access granted: ${access}`);
// }else{
//     console.log(`Access granted: ${access}`);
// }


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q13: Largest Number Finder => Get three numbers, find and display the largest using nested if statements

// var number01= +window.prompt("Please, Enter the first number :");
// var number02= +window.prompt("Please, Enter the second number :");
// var number03= +window.prompt("Please, Enter the third number :");


// if(number01 >= number02){
//     if(number01 >= number03){
//         console.log(`Largest number is: ${number01}`);
//     }
//     else{
//         console.log(`Largest number is: ${number03}`);
//     }
// }else{
//     if(number02 >= number03){
//         console.log(`Largest number is: ${number02}`);
//     }else{
//         console.log(`Largest number is: ${number03}`);
//     }
// }


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q14: Salary Calculator => Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)

// var workedHours= +window.prompt("Please, Enter your total worked hours :");
// var rate= +window.prompt("Please, Enter your hourly rate :");

// var overtimeHours = 0;
// var rateOfOvertime = 0;
// var regularHours = 0;
// var totalSalary = 0;

// if(workedHours > 40){
//     overtimeHours = workedHours - 40  ; // no. of  overtime hours
// }else{
//     overtimeHours=0;
// }
// regularHours= (workedHours - overtimeHours) * rate;
// rateOfOvertime =(1.5 * rate * overtimeHours) ;
// totalSalary=regularHours+ rateOfOvertime;

// console.log(`Regular: $${regularHours}, Overtime: $${rateOfOvertime}, Total: $${totalSalary}`);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q15: BMI Calculator => BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-29.9), Obese(30+)

// var weight= +window.prompt("Please, Enter your weight in(kg) :");
// var height= +window.prompt("Please, Enter your height in(m) :");


//  var BMI = weight / (height ** 2);

// if(BMI < 18.5){
//     console.log(`BMI: ${BMI.toFixed(2)} - Underweight`);
// } else if(BMI < 25 ){
//     console.log(`BMI: ${BMI.toFixed(2)} - Normal weight`);
// }else if(BMI < 30){
//     console.log(`BMI: ${BMI.toFixed(2)} - Overweight`);
// }else{
//     console.log(`BMI: ${BMI.toFixed(2)} - Obese`);
// }



// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q16: Shopping Cart Total => Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price

// var amount= +window.prompt("Please, Enter the purchase amount : ");

// var discountAmount =0;
// var taxes =0;
// var discount =0;


// if(amount > 100){
//     discountAmount=0.05; // 5%
// }else{
//     discountAmount=0;
// }

// taxes= amount * 0.1; // 10%
// discount=amount * discountAmount;

// var finalPrice=amount + taxes - discount;


// console.log(`Subtotal: $${amount}, Tax: $${taxes}, Discount: $${discount}, Final: $${finalPrice}`);



// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q17: ATM Simulator => Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it

// var operation = +window.prompt("Please, Enter the operation you want :");
// var amount = +window.prompt("Please, Enter the amount of money :");
// var currentBalance = +window.prompt("Please, Enter the currentBalance :");


// switch (operation) {
//     case 1:
//         console.log(`Your balance is: $${currentBalance}`);
//         break;
//     case 2:
//         console.log(`Withdrew $${amount}. New balance: $${currentBalance - amount}`);
//         break;
//     case 3:
//         console.log(`Deposited $${amount}. New balance: $${currentBalance + amount}`);
//         break;
//     default:
//         console.log("Invalid operation!");
//         break;
// }



// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q18: FizzBuzz => Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'

// var cartona='';

// for(var i=1; i<=100 ;i++){
//     if(i % 3 ==0 && i % 5 == 0){
//         cartona+="FizzBuzz ";
//     }else if(i % 5 == 0 ){
//         cartona+="Buzz ";
//     }else if(i % 3 ==0 ){
//         cartona+="Fizz ";
//     }else{
//         cartona+=i+" ";
//     }
// }
// console.log(cartona);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q19: Star Pattern Printer => The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the number of stars per line increases incrementally, forming a triangular structure.

// var rows= +window.prompt("Please, Enter the number of rows :");
// var cartona="";

// for (var i = 1; i <= rows; i++) {
//     for (var j = 1; j <= i; j++) {
//         cartona+="*";
//     }
//     cartona+="\n";
// }

// console.log(cartona);


// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//
// #region Q20: Sum of Digits => Get a number from the user and add up all of its digits.Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.

// var number=window.prompt("Please, Enter a number :");
// var totalSumOfDigits=0;

// for (var i = 0; i < number.length ; i++) {
//     totalSumOfDigits+=Number(number.charAt(i));
// }

// console.log(`Sum of digits: ${totalSumOfDigits}`);



// #endregion
// --------------------------------------------------------------------------------------------------------------------------------------------//

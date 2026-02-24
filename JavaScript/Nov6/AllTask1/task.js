// // 1. How do you declare and check the type of a variable?
// let name = "nikhil";
// let age = 25;
// let isStudent = true;
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof isStudent);

// // 2. What is the difference between null and undefined?
// let a;
// let b = null;
// console.log(a); // undefined
// console.log(b); // null
// console.log(typeof a);
// console.log(typeof b);

// // 3. How do you check if a variable is an array?
// let arr = [1, 2, 3];
// console.log(Array.isArray(arr));

// // 4. What are the different types of numbers in JavaScript?
// let intNum = 10;
// let floatNum = 10.5;
// let notNum = NaN;
// console.log(typeof intNum);
// console.log(typeof floatNum);

// // 5. What is the result of adding a number and a string?
// console.log(5 + "apple");

// // 6. How do NaN and typeof NaN behave?
// let x = 0 / 0;
// console.log(x);
// console.log(typeof x);

// // 7. What happens when you compare a string with a number?
// console.log("5" == 5);
// console.log("5" === 5);

// // 8. What is the difference between primitive and reference types?
// let num1 = 5;
// let num2 = num1;
// num2 = 10;
// console.log(num1, num2);

// let obj1 = { name: "Akhil" };
// let obj2 = obj1;
// obj2.name = "Verma";
// console.log(obj1.name, obj2.name);

// // 9. How does typeof behave with different types?
// console.log(typeof 42);
// console.log(typeof "hello");
// console.log(typeof true);
// console.log(typeof {});
// console.log(typeof []);
// console.log(typeof null);
// console.log(typeof undefined);

// // 10. What happens when you convert between types explicitly?
// console.log(Number("123"));
// console.log(String(123));
// console.log(Boolean(0));

// // 11. Use an if statement to check if a number is positive
// let n1 = 5;
// if (n1 > 0) {
//   console.log("Positive");
// }

// // 12. Use if-else to determine if a number is even or odd
// let n2 = 8;
// if (n2 % 2 === 0) {
//   console.log("Even");
// } else {
//   console.log("Odd");
// }

// // 13. Use if-else if to check a range of numbers
// let n3 = 15;
// if (n3 < 0) {
//   console.log("Negative");
// } else if (n3 <= 10) {
//   console.log("0 to 10");
// } else if (n3 <= 20) {
//   console.log("11 to 20");
// } else {
//   console.log("Greater than 20");
// }

// // 14. Use a switch statement to display the day of the week
// let day = 3;
// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// // 15. Identify a null value
// let val = null;
// if (val === null) {
//   console.log("Value is null");
// }

// // 16. Check if a number is positive, negative, or zero
// let n4 = -2;
// if (n4 > 0) {
//   console.log("Positive");
// } else if (n4 < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }

// // 17. Check if a string is empty
// let str = "";
// if (str === "") {
//   console.log("String is empty");
// } else {
//   console.log("String is not empty");
// }

// // 18. Check if a number is greater than 100
// let n5 = 120;
// if (n5 > 100) {
//   console.log("Greater than 100");
// }

// // 19. Check if a person is eligible to vote
// let age1 = 20;
// if (age1 >= 18) {
//   console.log("Eligible to vote");
// } else {
//   console.log("Not eligible to vote");
// }

// // 20. Check if a number is divisible by both 3 and 5
// let n6 = 15;
// if (n6 % 3 === 0 && n6 % 5 === 0) {
//   console.log("Divisible by 3 and 5");
// }

// // 21. Check if a number is negative
// let n7 = -10;
// if (n7 < 0) {
//   console.log("Negative number");
// }

// // 22. Check if a number is divisible by 2
// let n8 = 12;
// if (n8 % 2 === 0) {
//   console.log("Divisible by 2");
// }

// // 23. Check if a number is between 10 and 20
// let n9 = 15;
// if (n9 >= 10 && n9 <= 20) {
//   console.log("Number is between 10 and 20");
// }

// // 24. Check if a person is eligible for senior citizen benefits
// let age2 = 65;
// if (age2 >= 60) {
//   console.log("Eligible for senior benefits");
// }

// // 25. Check if a number is zero
// let n10 = 0;
// if (n10 === 0) {
//   console.log("Number is zero");
// }

// // 26. Check if a number is between 1 and 100
// let n11 = 45;
// if (n11 >= 1 && n11 <= 100) {
//   console.log("Number is between 1 and 100");
// }

// // 27. Check if a string contains the word "JavaScript"
// let text = "I am learning JavaScript";
// if (text.includes("JavaScript")) {
//   console.log("Contains JavaScript");
// }

// // 28. Check if a number is positive, negative, or zero using else if statement
// let n12 = 0;
// if (n12 > 0) {
//   console.log("Positive");
// } else if (n12 < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }

// // 29. Grade classification based on score using else if statement
// let marks = 85;
// if (marks >= 90) {
//   console.log("A Grade");
// } else if (marks >= 80) {
//   console.log("B Grade");
// } else if (marks >= 70) {
//   console.log("C Grade");
// } else {
//   console.log("Fail");
// }

// // 30. Check if a number is within a specific range using else if
// let n = 75;

// if (n < 0) {
//   console.log("Number is below 0");
// } else if (n >= 0 && n <= 50) {
//   console.log("Number is between 0 and 50");
// } else if (n > 50 && n <= 100) {
//   console.log("Number is between 51 and 100");
// } else {
//   console.log("Number is above 100");
// }



// // 35. What does the || (OR) operator do?
// let a1 = false;
// let b1 = true;
// console.log(a1 || b1); // true (if any one is true)


// // 36. What is the result of the ! (NOT) operator?
// let val1 = true;
// console.log(!val1); // false (NOT reverses boolean)


// // 37. How do you use the ternary operator?
// let age = 18;
// let result = (age >= 18) ? "Adult" : "Minor";
// console.log(result);


// // 38. What is the result of the ++ (increment) operator?
// let num1 = 5;
// num1++;
// console.log(num1); // 6


// // 39. What is the result of the -- (decrement) operator?
// let num2 = 5;
// num2--;
// console.log(num2); // 4


// // 40. What does the + operator do when used with two strings?
// let str1 = "Hello";
// let str2 = "World";
// console.log(str1 + " " + str2); // "Hello World"


// // 41. How do you perform a comparison with != ?
// let n1 = 10;
// let n2 = 20;
// console.log(n1 != n2); // true (10 is not equal to 20)


// // 42. What is the result of the typeof operator?
// let value = 123;
// console.log(typeof value); // "number"


// // 43. What is the result of a || b when a is falsy?
// let a2 = 0;
// let b2 = "Backup";
// console.log(a2 || b2); // "Backup" (because a2 is falsy)



// // 1. Write a for loop to print numbers from 1 to 10
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }


// // 2. Use a for loop to print numbers from 10 down to 1
// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }


// // 3. Skip printing the number 3 when looping from 1 to 5
// for (let i = 1; i <= 5; i++) {
//   if (i === 3) continue;
//   console.log(i);
// }


// // 4. Use a nested for loop to print a 3x3 multiplication table
// for (let i = 1; i <= 3; i++) {
//   for (let j = 1; j <= 3; j++) {
//     console.log(i + " x " + j + " = " + (i * j));
//   }
// }


// // 5. Write a for loop to print every 3rd number from 0 to 15
// for (let i = 0; i <= 15; i += 3) {
//   console.log(i);
// }


// // 6. Loop through each character of "hello" and print individually
// let word = "hello";
// for (let i = 0; i < word.length; i++) {
//   console.log(word[i]);
// }


// // 7. Use a while loop to calculate the sum of numbers from 1 to 10
// let i = 1;
// let sum = 0;
// while (i <= 10) {
//   sum += i;
//   i++;
// }
// console.log("Sum:", sum);


// // 8. Write a while loop that prints numbers from 10 down to 1
// let n1 = 10;
// while (n1 >= 1) {
//   console.log(n1);
//   n1--;
// }


// // 9. Skip the number 3 and print all numbers 1 to 5 using a while loop
// let n2 = 1;
// while (n2 <= 5) {
//   if (n2 !== 3) console.log(n2);
//   n2++;
// }


// // 10. Loop through each character of "hello" using a while loop
// let text = "hello";
// let index = 0;
// while (index < text.length) {
//   console.log(text[index]);
//   index++;
// }


// // 11. Write a while loop to print every second number between 0 and 10
// let n3 = 0;
// while (n3 <= 10) {
//   console.log(n3);
//   n3 += 2;
// }


// // 12. Use a while loop to sum all even numbers between 1 and 20
// let num = 1;
// let total = 0;
// while (num <= 20) {
//   if (num % 2 === 0) total += num;
//   num++;
// }
// console.log("Sum of even numbers:", total);


// // 13. Correct syntax of a do...while loop to print numbers 1 to 5
// let a = 1;
// do {
//   console.log(a);
//   a++;
// } while (a <= 5);


// // 14. Write a do...while loop that prints numbers from 10 down to 1
// let b = 10;
// do {
//   console.log(b);
//   b--;
// } while (b >= 1);



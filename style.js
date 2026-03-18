//Take a string number from prompt and convert it to number, then add 10 and print the result.
/* let age = prompt("Enter ur age");
console.log(Number(age) + 10); */

//Take two numbers using prompt, convert them using Number() and print their sum.
/* let ageHarish = +prompt("Enter ur age");
let ageRagnar = +prompt("Enter ur age"); //+prompt another way
console.log(ageHarish + ageRagnar);
 */

//Take a user input value and print whether it becomes true or false using Boolean().
/* let user1 = Boolean(prompt("Enter ur age")); //we can also add constructor befor prompt
console.log(user1); */

//Convert "123" to number and multiply by 5.
/* let num1 = Number("123");
console.log(num1*5);
 */

//Convert true and false into numbers and print the result.
/* let check = confirm("Had ur breakfast");
let ageconfirmation = confirm("Are u 18+");
console.log(check + ageconfirmation); */

//Take a string input and check if it becomes true or false using Boolean().
/* let name1 = prompt("Enter ur name")
console.log(Boolean(name1)); */

//Convert "100" and "50" to numbers and find difference.
/* let num1 = Number("100");
let num2 = Number("50");
console.log(num1 - num2);
 */

//Convert null, undefined, and "" into numbers and print the result.
/* let num1= Number();
console.log(num1); //ans: 0
let num2 = Number("");
console.log(num2); // ans: 0
let num3 = Number(undefined);
console.log(num3); //ans: nan
 */

//Add "10" and 20 and explain why the result happens.
/* let num1 = "10";
let num2 = 20;
console.log(num1 + num2); // num1 is string and num2 is number so if i add it will print 1020
 */

//Convert "25" into number and check if it is greater than 20.
/* let num1 = Number("25");
if(num1>20) {
    console.log("Yes its greater than 20");
    
}else{
    console.log("Its lesser than 20");
    
} */

//: If / Else Real-Time Tasks
//Ask user age and check if they are eligible to vote.
/* let userage = Number(prompt("Enter your age")); //prompt always gives value in string so if u neednumber always add number constructor before prompt
if(userage >= 18) {
    alert("Your eligible");
} else {
    alert("Your not eligible");
}  */

//Take a number and check if it is positive or negative.
/* let num1 = Number(prompt("Enter a number"));
if(num1>=0) {
    console.log("Positive");
}else {
    console.log("Negative");
    
} */

//Check if a number is even or odd.
/* let num1 = Number(prompt("Enter a number"));
if(num1%2 == 0) {
    console.log("Its a even number");
    
}else {
    console.log("Its a odd number");
    
} */

//Take 3 numbers and print the largest number.
/* let num1 = Number(prompt("Enter a number"));
let num2 = Number(prompt("Enter a number"));
let num3 = Number(prompt("Enter a number"));

if(num1>=num2 && num1>=num3) {
    console.log(num1 + ": " + "Is greater");
    
}else if(num2>=num1 && num2>=3) {
    console.log(num2 + ": " + "Is greater");
    
}else {
    console.log(num3 + ": " + "Is greater");
    
} */

/* Ask user temperature
above 35 → "Hot day"
below 20 → "Cold day"
otherwise → "Normal weather" */
/* let userinput = Number(prompt("Enter todays temp"));
if(userinput>35) {
    alert("Hot day");
}else if(userinput<20) {
    alert("Cold day");
}else {
    alert("Normal weather");
}
 */

//Check if a student passed or failed (pass mark = 35).
/* let studentMark = Number(prompt("Enter ur mark"));
if(studentMark>=35) {
    alert("Pass");
}else {
    alert("Fail");
} */

//Ask username and password and validate login.
/* let username = prompt("Enter user name");
let password = prompt("Enter Password");
if(username==="Harish" && password==="1234") {
    alert("Sucessfully logged in")
}else {
    alert("Login failed")
} */

//Check if a year is leap year.
/* let year = Number(prompt("Enter your year"));
if(year%4===0 && year%100!==0 || year%400===0) {
    alert("Its a leap year");
}else {
    alert("Its not a leap year");
} */

/* Ask user time (24 hours) and show
Morning / Afternoon / Evening / Night. */
/* let usertime = prompt("Enter time in 24 hrs format");
if(usertime>=5 && usertime<12) {
    alert("Morning");
}else if(usertime>=12 && usertime<17) {
    alert("Afternoon");
}else if(usertime>=17 && usertime<21) {
    alert("Evening");
}
else {
    alert("Night");
} */

/* Ask salary and calculate tax
50000 → 20% tax
30000 → 10% tax
else → no tax. */

/* let salary = prompt("Enter your salary");
if(salary>=50000) {
    alert(salary*20/100);
}else if(salary>=30000) {
    alert(salary*10/100);
} else {
    alert("No Tax");
} */

//: Loop Based Tasks
//Print numbers 1 to 10 using for.
/* for (i=1; i<=10; i++) {
    console.log(i);
    
} */

//Print 10 to 1 countdown.
/* for(i=10; i>=1; i--) {
    console.log(i);
    
} */

//Print even numbers from 1–50.
/* for(i=1; i<=50; i++) {
    if(i%2==0) {
     console.log(i);
    }
    
    
} */

//Print odd numbers from 1–50.
/* for(i=1; i<=50; i++) {
    if(i%2!=0) {
        console.log(i);
        
    }
} */
//Print multiplication table for a given number.
/* let num1 = Number(prompt("Enter a number"));
for(let i =1; i<=10; i++) {
    console.log(num1*i);
    
} */

//Find sum of numbers from 1–100.
/* let sum = 0;

for (let i=1; i <= 100; i++) {
    sum = sum + i;  //here sum is reinitilized every time
}

console.log(sum); */

//Find factorial of a number.

/* let num1 = Number(prompt("Enter a number"));
let factorial = 1;
for(let i=1; i<=num1; i++) {
    factorial = factorial*i;
    
}
console.log(factorial); */

//Count how many numbers between 1–100 are divisible by 5
/* let count = 0;
for(let i=1; i<=100; i++) { //i++ defines the loop forward
    if(i%5==0) {
        count++ //count++ defines the count of numbers which enters the condition
    }
}
console.log(count); */

//Print square of numbers from 1–10
/* let count = 0;
for(let i=1; i<=10; i++) {
    console.log(i*i);
    
}
 */
/* Reverse a number using loop.2+7+15+26+46
Example
1234 → 4321 */

/* Array Tasks
Print all elements in array using for of.
["apple","banana","orange"]
Count total elements in an array.
Find largest number in array.
Find sum of array numbers.
Print only even numbers from array.
Example
[2,5,8,11,20]
Output
2
8
20
36–40 : Object Tasks */

/* let fruits = ["apple", "banana", "orange"];

for (let item of fruits) {
    console.log(item);
} */

/* let fruits = ["apple", "banana", "orange"];

console.log("Total elements:", fruits.length);
 */

/* let numbers = [10, 45, 7, 89, 23];

let max = numbers[0];

for (let num of numbers) {
    if (num > max) {
        max = num;
    }
}

console.log("Largest number:", max);

 */

/* let numbers = [2, 5, 8, 11, 20];

let sum = 0;

for (let num of numbers) {
    sum += num;
}

console.log("Sum:", sum); */

/* let numbers = [2, 5, 8, 11, 20];

for (let num of numbers) {
    if (num % 2 === 0) {
        console.log(num);
    }
} */

/* Object Tasks
Print all keys and values from object using for in.
{
name:"John",
age:25,
city:"Chennai"
}
Count how many properties are inside an object.
Check if object contains salary property.
Print only values from object.
Create employee object and display employee details.
Example
name
role
salary
department */

/* let person = {
    name: "John",
    age: 25,
    city: "Chennai"
};

for (let key in person) {
    console.log(key, ":", person[key]);
} */

/* let person = {
    name: "John",
    age: 25,
    city: "Chennai"
};

let count = 0;

for (let key in person) {
    count++;
}

console.log("Total properties:", count); */

/* let person = {
    name: "John",
    age: 25,
    city: "Chennai"
};

if ("salary" in person) {
    console.log("Salary exists");
} else {
    console.log("Salary not found");
} */

/* let person = {
    name: "John",
    age: 25,
    city: "Chennai"
};

for (let key in person) {
    console.log(person[key]);
} */

/* let employee = {
    name: "Ragnar",
    role: "Developer",
    salary: 50000,
    department: "IT"
};

for (let key in employee) {
    console.log(key + ":", employee[key]);
} */
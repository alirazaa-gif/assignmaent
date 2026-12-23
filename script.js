// // chapter no 1

// alert("Welcome to my website!");
// alert("Error! Please enter a valid password.");
// alert("Welcome to JS Land...\nHappy Coding!");
// alert("Welcome to JS Land...");
// alert("Happy Coding!");
// alert("Hello... I can run JS through my web browser's console");

// // chapter no 2

// var username;
// var myName = "zaib Khan";
// var message;
// message = "Hello World";
// alert(message);
// var name = "noor khan";
// var age = "15 years old";
// var course = "Certified Mobile Application Development";
// alert(name);
// alert(age);
// alert(course);
// var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
// alert(pizza);
// var email = "example@example.com";
// alert("My email address is " + email);
// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn from the Book " + book);

// // chapter no 2

// var age = 15;
// alert("I am " + age + " years old");
// var visits = 14;
// alert("You have visited this site " + visits + " times");
// var birthYear = 1990;
// var visitorName = "John Doe";
// var productTitle = "T-shirt";
// var quantity = 5;


// // chapter  no 4

// var name = "zaib", age = 15, city = "Karachi";
// var myName = "Ayesha";
// var _age = 15;
// var $city = "Karachi";
// var name1 = "Ali";
// var my_1stVariable = "Hello";

// // chapter no 5

// var num1 = 3;
// var num2 = 5;
// var sum = num1 + num2;
// console.log("Sum of 3 and 5 is " + sum);
// var num1 = 3;
// var num2 = 5;
// var a;
// console.log("Value after variable declaration is " + a);
// a = 5;
// console.log("Initial value: " + a);
// a++;
// console.log("Value after increment is: " + a);
// a = a + 7;
// console.log("Value after addition is: " + a);
// a--;
// console.log("Value after decrement is: " + a);
// var remainder = a % 3;
// console.log("The remainder is: " + remainder);
// var ticketPrice = 600;
// var totalCost = ticketPrice * 5;
// console.log("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR");
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;
// console.log("Total marks: " + totalMarks);
// console.log("Marks obtained: " + marksObtained);
// console.log("Percentage: " + percentage + "%");
// var totalPKR = (10 * 104.80) + (25 * 28);
// console.log("Total Currency in PKR: " + totalPKR);


// chapter no 6 t0 9


var a = 10;
 console.log("The value of a is: " + a);
 ++a;
 console.log("The value of ++a is: " + a);
 console.log("Now the value of a is: " + a);
 a++;
 console.log("The value of a++ is: " + a);
 console.log("Now the value of a is: " + a);
 --a;
 console.log("The value of --a is: " + a);
 console.log("Now the value of a is: " + a);
 a--;
 console.log("The value of a-- is: " + a);
 console.log("Now the value of a is: " + a);
 var a = 2, b = 1;
 var result = --a - --b + ++b + b--;
 console.log("--a is: " + --a);
 console.log("--a - --b: " + (--a - --b));
 console.log("--a - --b + ++b: " + (--a - --b + ++b));
 console.log("--a - --b + ++b + b--: " + (--a - --b + ++b + b--));
 console.log("a is: " + a);
 console.log("b is: " + b);
 console.log("result is: " + result);
var userName = prompt("Enter your name");
alert("Hello " + userName + ", Welcome!");
var num = prompt("Enter a number", 5);
if (num === "" || num === null) {
    num = 5;
}
alert(
  num + " x 1 = " + num * 1 + "\n" +
  num + " x 2 = " + num * 2 + "\n" +
  num + " x 3 = " + num * 3 + "\n" +
  num + " x 4 = " + num * 4 + "\n" +
  num + " x 5 = " + num * 5 + "\n" +
  num + " x 6 = " + num * 6 + "\n" +
  num + " x 7 = " + num * 7 + "\n" +
  num + " x 8 = " + num * 8 + "\n" +
  num + " x 9 = " + num * 9 + "\n" +
  num + " x 10 = " + num * 10
);
var sub1 = prompt("Enter first subject");
var sub2 = prompt("Enter second subject");
var sub3 = prompt("Enter third subject");

var obt1 = +prompt("Obtained marks of " + sub1);
var obt2 = +prompt("Obtained marks of " + sub2);
var obt3 = +prompt("Obtained marks of " + sub3);

var totalObtained = obt1 + obt2 + obt3;
var percentage = (totalObtained / 300) * 100;

alert(
  sub1 + ": " + obt1 + "/100\n" +
  sub2 + ": " + obt2 + "/100\n" +
  sub3 + ": " + obt3 + "/100\n" +
  "Total: " + totalObtained + "/300\n" +
  "Percentage: " + percentage + "%"
);

// chapter no 9 to 11
var city = prompt("Enter your city name");
if (city === "Karachi") {
    alert("Welcome to city of lights");
}

var gender = prompt('write your gender please!')
if (gender === "male"){
    alert("hello Sir!")
}
if (gender === "male"){
    alert("hello mam!")
}

var color = prompt("Enter color of traffic signal");
if (color === "red") {
    alert("Must Stop");
}
if (color === "yellow") {
    alert("Ready to move");
}
if (color === "green") {
    alert("Move now");
}

var fuel = prompt("Enter remaining fuel in litres");
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

var obt1 = +prompt("Enter marks of subject 1");
var obt2 = +prompt("Enter marks of subject 2");
var obt3 = +prompt("Enter marks of subject 3");
var totalMarks = +prompt("Enter total marks");

var obtained = obt1 + obt2 + obt3;
var percentage = (obtained / totalMarks) * 100;

var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

alert("Total Marks: " + totalMarks + "\nMarks Obtained: " + obtained + "\nPercentage: " + percentage + "%\nGrade: " + grade + "\nRemarks: " + remarks);


var secret = 7;
var guess = +prompt("Guess the secret number (1 to 10)");
if (guess === secret) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secret) {
    alert("Close enough to the correct answer");
} else {
    alert("Wrong, try again");
}

var num = +prompt("Enter a number");
if (num % 3 === 0) {
    alert("Number is divisible by 3");
} else {
    alert("Number is NOT divisible by 3");
}

var num = +prompt("Enter a number");
if (num % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}

// chapter no 12 & 13

// var char = prompt("Enter a character");

// if (char >= "0" && char <= "9") {
//     alert("It is a Number");
// } else if (char >= "A" && char <= "Z") {
//     alert("It is an Uppercase Letter");
// } else if (char >= "a" && char <= "z") {
//     alert("It is a Lowercase Letter");
// } else {
//     alert("Something else");
// }

// var num1 = +prompt("Enter first number");
// var num2 = +prompt("Enter second number");

// if (num1 > num2) {
//     alert(num1 + " is larger");
// } else if (num2 > num1) {
//     alert(num2 + " is larger");
// } else {
//     alert("Both numbers are equal");
// }

// var num = +prompt("Enter a number");

// if (num > 0) {
//     alert("Number is Positive");
// } else if (num < 0) {
//     alert("Number is Negative");
// } else {
//     alert("Number is Zero");
// }

// var char = prompt("Enter a character");

// if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     alert(true);
// } else {
//     alert(false);
// }

// var correctPassword = "saylani123";

// var userPassword = prompt("Enter your password");

// if (userPassword === "" || userPassword === null) {
//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// } else {
//     alert("Incorrect password");
// }

// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }

// alert(greeting);

// var time = +prompt("Enter time in 24 hours format like 1900");

// if (time >= 0 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time");
// }

// // // chapter 13 to 15

// var age = [1,2,4,6,8,9,5,43]
// var bool = [true,false,true,false]
// var data = ['ali',20,'matric',true]
// console.log(age.length)
// var studentName = ['sana','admin','sania']
// studentName[3] = 'ali'

// console.log(studentName)
// studentName.pop()
// console.log(studentName)
// studentName.push('hamza','muzammil')
// console.log(studentName)
// studentName.shift()
// console.log(studentName)
// studentName.unshift('danish')
// console.log(studentName)
// studentName.splice(2,0, 'muskan')
// console.log(studentName)
// studentName.splice(1,2,'nimra')
// console.log(studentName)
// var newArray = studentName.slice(1,4)
// console.log(newArray)





//  // chapter 14-16 //

//  var studentNames = [];
//  var studentNames = new Array();
//  var stringsArray = ['apple','mango','banana']
//  var numbersArray = [10, 20, 30, 40, 50]
//  var boolArrays = [true, false, true, false]
//  var dataArray = ['ali', 18, true, 'karachi', 85.5]
//  var qualification = ['SSC', 'HSC', 'BSC', 'BS', 'BCOM', 'MS', 'M.Phil', 'PhD']
//  console.log (studentNames)
// console.log (stringsArray)
// console.log (dataArray)
// console.log(boolArrays)
// console.log(qualification)



// var studentNames = ["Nida", "Sidra", "Iqra"];
// var studentScores = [320, 230, 480];
// var totalMarks = 500;

// var percentage1 = (studentScores[0] / totalMarks) * 100;
// var percentage2 = (studentScores[1] / totalMarks) * 100;
// var percentage3 = (studentScores[2] / totalMarks) * 100;

// console.log("Score of " + studentNames[0] + " is " + studentScores[0] + ". Percentage: " + percentage1 + "%");
// console.log("Score of " + studentNames[1] + " is " + studentScores[1] + ". Percentage: " + percentage2 + "%");
// console.log("Score of " + studentNames[2] + " is " + studentScores[2] + ". Percentage: " + percentage3 + "%");


// var colors = ['Red', 'Blue', 'Green']
// console.log(colors)
// colors.unshift('Pink')
// console.log (colors)


// colors.push('yellow')
// console.log(colors)

// colors.unshift('brown', 'black')
// console.log(colors)

// var colors = ["Red", "Green", "Blue"];
// alert("Original: " + colors);

// // a) Shuru me add karna
// var startColor = prompt("Which color you want to add at beginning?");
// colors.unshift(startColor);
// alert("After adding at beginning: " + colors);

// // b) Akhir me add karna
// var endColor = prompt("Which color you want to add at end?");
// colors.push(endColor);
// alert("After adding at end: " + colors);

// // c) Shuru me 2 aur add karna
// colors.unshift("Pink", "Orange");
// alert("After adding 2 more at beginning: " + colors);

// // d) Pehla delete karna
// colors.shift();
// alert("After deleting first: " + colors);

// // e) Aakhri delete karna
// colors.pop();
// alert("After deleting last: " + colors);

// // f) Apni marzi ki jagah par add karna
// var index = +prompt("At which index you want to add color?");
// var newColor = prompt("Which color?");
// colors.splice(index, 0, newColor);
// alert("After adding: " + colors);

// // g) Apni marzi ki jagah se delete karna
// var delIndex = +prompt("At which index you want to delete?");
// var delCount = +prompt("How many colors to delete?");
// colors.splice(delIndex, delCount);
// alert("After deleting: " + colors);

// var scores = [320, 230, 480, 120];
// alert("Scores of Students: " + scores);
// scores.sort();
// alert("Ordered Scores of Students: " + scores);

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// alert("Cities list: " + cities);
// var selectedCities = cities.slice(2, 4);
// alert("Selected cities list: " + selectedCities);

// var arr = ["This", "is", "my", "cat"];
// alert("Array: " + arr);
// alert("String: " + arr.join(" "));
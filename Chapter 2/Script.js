let age = 25;
const pi = 3.14;
var city = "Pune";
let isStudent = true;
let score = null; //can give value has null and update later
age = 28;
//let can be change later it is block scope
//const cannot be change later it is block scope
//var is old Avoid to in today in JavaScript

/*Block Scope means when they are declared under {} block 
they stay inside of it only dies outside of block and 
can be reuse for other purpose outside the block*/

//Thumb Rule
//Use const by default and if need to change then make it let
console.log("age:", age);
console.log("pi:", pi);
console.log("city:", city);
console.log("isStudent:", isStudent);
console.log("score:", score);

//naming rules
//Use camelCase very best and give meaningful names totalPrice not tp
//Cannot start with digit,no space or special characters like -.@,# are not allowed
//Cannot be reserved word like class, let ,var,const, etc, ....
//Names Can be Case Sensitive
let marks;
console.log(marks); //it will display undeffined
marks = 99;
console.log("marks:", marks);

let x = 1,
  y = 2,
  z = 3; //this works but new line for everone is easier for understanding
console.log(x, y, z);
let country = "india"; //const country = "india";
//change const to let
country = "usa";
console.log("country:", country);

// let name = "Raj";
// let name = "raju";
// console.log(name);  this not allowed already been declared

let $time = "8pm"; //use of $ is allowed with the variables
console.log("$time:", $time);

console.log("Type of Priviously diclared Variables");
console.log("age:", typeof age);
console.log("pi:", typeof pi);
console.log("city:", typeof city);
console.log("isStudent:", typeof isStudent);
console.log("score:", typeof score);

//Swapping two variables
console.log("Swapping two variables");
let a = 1;
let b = 2;
[a, b] = [b, a]; //Swapping values of a with b and b with a
console.log(a, b);

//Mini example:area of circle
console.log("Mini example:area of circle");
const pie = 3.14;
let radius = 5;
console.log("Radius:", radius);
let area = pie * radius * radius;
console.log("Area:", area);

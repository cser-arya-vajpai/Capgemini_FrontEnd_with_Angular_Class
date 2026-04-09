"use strict";
// ================= BASIC VARIABLES =================
// Type annotation (explicit typing)
let message = "Hello";
console.log(message);
let num = 52;
// Type inference (TS automatically detects type)
let a = 100;
console.log(a);
// ================= ARRAYS =================
// Typed arrays
let arr = ["hi", "78"];
let arr1 = [1, 2, 3];
console.log(arr);
console.log(arr1);
// ================= TUPLES =================
// Fixed type + order
let tup1 = [1, "hi"];
console.log(tup1);
// Tuple containing object
let tup2 = [1, { name: "Arya", age: 21 }];
console.log(tup2);
// ================= FUNCTIONS =================
// Normal function with types
function add(a, b) {
    return a + b;
}
console.log(add(2, 3));
// Arrow function
const sub = (a, b) => {
    return a - b;
};
console.log(sub(4, 5));
// ================= HIGHER ORDER FUNCTION =================
// Function using other functions based on operator
function calc(a, b, op) {
    if (op === '+') {
        return add(a, b);
    }
    else if (op === '-') {
        return sub(a, b);
    }
    else {
        throw new Error("Invalid operator");
    }
}
console.log(calc(1, 2, '+'));
console.log(calc(10, 4, '-'));
// ================= CLASS =================
// Class with constructor
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hi, I am ${this.name}`);
    }
}
// Object creation
let p1 = new Person("Arya", 21);
p1.greet();
// ================= REASSIGN VARIABLE =================
// Variable with annotation and reassignment
let score = 50;
score = 80; // valid reassignment
console.log(score);
// ================= SPECIAL DATATYPES =================
// UNKNOWN (safe alternative to any)
let n1 = 54;
n1 = "hi";
console.log(n1);
// ANY (no type checking - avoid)
let n2 = 10;
n2 = "hello";
n2 = true;
console.log(n2);
// VOID (function returns nothing)
function logMessage() {
    console.log("This is a void function");
}
// NEVER (function never returns)
function throwError() {
    throw new Error("Something went wrong");
}
// ================= CUSTOM TYPES =================
// UNION TYPE (multiple allowed types)
let id = 90;
id = "hi";
let userId = 101;
let move = "left";
// ================= ENUM =================
var Status;
(function (Status) {
    Status[Status["SUCCESS"] = 0] = "SUCCESS";
    Status[Status["ERROR"] = 1] = "ERROR";
    Status[Status["LOADING"] = 2] = "LOADING";
})(Status || (Status = {}));
let currentStatus = Status.SUCCESS;
console.log(currentStatus);
// ================= TYPE ASSERTION =================
// Override inferred type (no runtime check)
let value = "Hello World";
let strLength = value.length;
console.log(strLength);
// ================= TYPE ANNOTATION =================
// Explicitly defining type
let username = "Arya";

// ================= BASIC VARIABLES =================

// Type annotation (explicit typing)
let message: string = "Hello";
console.log(message);

let num: number = 52;

// Type inference (TS automatically detects type)
let a = 100;
console.log(a);


// ================= ARRAYS =================

// Typed arrays
let arr: string[] = ["hi", "78"];
let arr1: number[] = [1, 2, 3];

console.log(arr);
console.log(arr1);


// ================= TUPLES =================

// Fixed type + order
let tup1: [number, string] = [1, "hi"];
console.log(tup1);


// ================= INTERFACE + TUPLE =================

// Defines structure of object
interface Details {
    name: string;
    age: number;
}

// Tuple containing object
let tup2: [number, Details] = [1, { name: "Arya", age: 21 }];
console.log(tup2);


// ================= FUNCTIONS =================

// Normal function with types
function add(a: number, b: number): number {
    return a + b;
}
console.log(add(2, 3));

// Arrow function
const sub = (a: number, b: number): number => {
    return a - b;
};

console.log(sub(4, 5));


// ================= HIGHER ORDER FUNCTION =================

// Function using other functions based on operator
function calc(a: number, b: number, op: string): number {
    if (op === '+') {
        return add(a, b);
    } else if (op === '-') {
        return sub(a, b);
    } else {
        throw new Error("Invalid operator");
    }
}

console.log(calc(1, 2, '+'));
console.log(calc(10, 4, '-'));

// ================= CLASS =================

// Class with constructor
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet(): void {
        console.log(`Hi, I am ${this.name}`);
    }
}

// Object creation
let p1 = new Person("Arya", 21);
p1.greet();


// ================= REASSIGN VARIABLE =================

// Variable with annotation and reassignment
let score: number = 50;
score = 80; // valid reassignment
console.log(score);


// ================= SPECIAL DATATYPES =================

// UNKNOWN (safe alternative to any)
let n1: unknown = 54;
n1 = "hi";
console.log(n1);

// ANY (no type checking - avoid)
let n2: any = 10;
n2 = "hello";
n2 = true;
console.log(n2);

// VOID (function returns nothing)
function logMessage(): void {
    console.log("This is a void function");
}

// NEVER (function never returns)
function throwError(): never {
    throw new Error("Something went wrong");
}


// ================= CUSTOM TYPES =================

// UNION TYPE (multiple allowed types)
let id: number | string = 90;
id = "hi";

// TYPE ALIAS
type UserID = number | string;
let userId: UserID = 101;

// LITERAL TYPE (restricted values)
type Direction = "left" | "right" | "up" | "down";
let move: Direction = "left";


// ================= ENUM =================

enum Status {
    SUCCESS,
    ERROR,
    LOADING
}

let currentStatus: Status = Status.SUCCESS;
console.log(currentStatus);


// ================= TYPE ASSERTION =================

// Override inferred type (no runtime check)
let value: any = "Hello World";
let strLength: number = (value as string).length;
console.log(strLength);


// ================= TYPE ANNOTATION =================

// Explicitly defining type
let username: string = "Arya";
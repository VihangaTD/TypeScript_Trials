"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Basic types
let age = 29;
let course = "Typsscript crash course";
let lessonCompleted = true;
let x = false; //not recomended
let courses = ["HTML", "CSS", "JS"];
let arr = [true, "123", 43];
let stringArr = [["a"], ["bf"]];
//Tuples
let person = ["Kohn", 25];
let people = [
    ["Alex", 23],
    ["Clex", 23],
    ["Llex", 23],
];
//Objects
let student = {
    name: "Liam",
    age: 14,
    isPassing: true
};
let student1 = {
    name: "Alex",
    age: 25,
    isPassing: true
};
let student2 = {
    name: "Alex",
    age: 25,
    isPassing: true
};
//Unions
let result = "John";
let johnIsPassing = "Passed";
//Type Assertion
let y = "Hello";
y = 22;
//Function
function sum(num1, num2) {
    return num1 + num2;
}
sum(1, 2);
function greet() {
    console.log("Hello");
}
//Generics
function getFirstElement(arr1) {
    return arr1[0];
}
getFirstElement([1, 2, 3]);
getFirstElement(["a", "n"]);
getFirstElement([true, false]);
//Enums
var Grade;
(function (Grade) {
    Grade["freshman"] = "First year student in cmps";
    Grade["sophomore"] = "Seconde year student in cmps";
    Grade["junior"] = "Third year student in cmps";
    Grade["senior"] = "Final year stundent in cmps";
})(Grade || (Grade = {}));
function displayStudentInfo(student) {
    const studentInfo = student.name + "\n" + student.age + "\n" + student.grade;
    document.body.innerHTML = studentInfo;
}
displayStudentInfo({
    name: "John",
    age: 15,
    grade: Grade.junior
});
//# sourceMappingURL=index.js.map
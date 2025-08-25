//Basic types
let age: number =29
let course: string ="Typsscript crash course"
let lessonCompleted: boolean =true
let x: any=false //not recomended

let courses: string[] = ["HTML","CSS","JS"]
let arr: any[] = [true,"123",43]
let stringArr: string[][] = [["a"],["bf"]]


//Tuples
let person:[string,number] = ["Kohn",25]
let people: [string,number][] = [
    ["Alex",23],
    ["Clex",23],
    ["Llex",23],
]


//Objects
let student: {
    name: string,
    age: number,
    isPassing: boolean
} ={
    name: "Liam",
    age: 14,
    isPassing:true
}


//Custom types
type Student = {
    name:string,
    age:number,
    isPassing:boolean
}

let student1:Student={
    name:"Alex",
    age:25,
    isPassing:true
}


//Interfaces
interface Student1{
    name:string,
    age:number,
    isPassing:boolean
}

let student2:Student1={
    name:"Alex",
    age:25,
    isPassing:true
}


//Unions
let result: string|number = "John"

type isPassing = "Passed" | "Failed"
let johnIsPassing: isPassing = "Passed"


//Type Assertion
let y: any="Hello"
y = <number> 22


//Function
function sum(num1:number,num2:number):number{
    return num1+num2
}
sum(1,2)

function greet():void{
    console.log("Hello")
}


//Generics
function getFirstElement<ArrType>(arr1: ArrType[]){
    return arr1[0]
}
getFirstElement<number>([1, 2, 3])
getFirstElement<string>(["a","n"])
getFirstElement<boolean>([true,false])


//Enums
enum Grade{
    freshman = "First year student in cmps",
    sophomore = "Seconde year student in cmps",
    junior = "Third year student in cmps",
    senior = "Final year stundent in cmps"
}

interface StundentObject{
    name:string,
    age?:number,//optional property
    grade:Grade
}

function displayStudentInfo(student: StundentObject):void{
    const studentInfo: string=student.name+"\n"+student.age+"\n"+student.grade
    document.body.innerHTML = studentInfo
}

displayStudentInfo({
    name:"John",
    
    grade:Grade.junior
})
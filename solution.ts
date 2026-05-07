/************ Problem 1 ************/
const filterEvenNumbers = (arr: number[]): number[] => {
    const result = arr.filter(i => i % 2 === 0)
    return result
}
// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]))


/************ Problem 2 ************/
const reverseString = (str: string): string => {
    const result = str.split("").reverse().join("")
    return result
}
// console.log(reverseString(""))


/************ Problem 3 ************/

type StringOrNumber = string | number

const checkType = (input: StringOrNumber) => {
    return typeof input === "string" ? "String" : "Number"
}
// console.log(checkType(42))


/************ Problem 4 ************/

let user = { id: 1, name: "John Doe", age: 21 }

const getProperty = <T, K extends keyof T>(obj: T, key: K) => {
    return obj[key]
}
// console.log(getProperty(user, "name"))


/************ Problem 5 ************/

interface Book {
    title: string;
    author: string;
    publishedYear: number
}

const toggleReadStatus = (obj: Book) => {
    const newObject = {
        ...obj,
        isRead: true
    }
    return newObject
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
// console.log(toggleReadStatus(myBook))


/************ Problem 6 ************/

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string
    constructor(name: string, age: number, grade: string) {
        super(name, age)
        this.grade = grade
    }

    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

const student = new Student("Alice", 20, "A");
// console.log(student.getDetails())


/************ Problem 7 ************/

const getIntersection = (arr1: number[], arr2: number[]): number[] => {

    const intersectedArray = []
    for (const number of arr1) {
        if (arr2.includes(number)) {
            intersectedArray.push(number)
        }
    }
    return intersectedArray
}
// console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]))

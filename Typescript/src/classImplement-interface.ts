interface User {
    name:string;
    age:number;
}

class Manager implements User {
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
}

// OR

class Manager1 implements User {
    constructor(public name:string,public age:number){
        this.name = name;
        this.age = age;
    }
}

let hire = new Manager("Mohammed",21)
console.log(hire.name)

// interfaces can be implemented as classes

// interface vs absatract

/*
questions:

1. implementing interfaces (types vs interface)
2. Abstract classes vs interfaces

if a class can implement an interfaces.

what is the point of an abstarct class?
*/


// defining types vs interface

interface User{
    name:string;
    age:number
}

type User1 = {
    name:string;
    age:number;
}

// we can not implement the [type] but we can implement [interface]
// we can do union [|] and intersection [&] in types not in interface
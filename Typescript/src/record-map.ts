// records give u cleaner type to objects

// syntax --> Record <key, value>
// eg: Record <string, number>

// ugly way

// type UserAge ={
//     [key:string]:number;
// }

// using record

// type Users = Record <string,number>;

// const users:Users ={
//     "moh@123":21,
//     "sha@123":22
// }

// type Users = Record <string,{age:number,name:string}>;

// const users:Users ={
//     "moh@123":{age:21,name:"mohammed"},
//     "sha@123":{age:22,name:"shaizan"}
// }


// U can create the object just by const user ={} or else u can create by doing the [MAP]

const people = new Map()

// const people1 = new Map <key,value> ()

// creates the obj
people.set("moh@123",{age:21,name:"mohammed"})
people.set("sha@123",{age:22,name:"shaizan"})

//get the obj

const res = people.get("moh@123")

//del the obj

const res1 = people.delete("sha@123")

console.log(res)
console.log(people)

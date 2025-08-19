interface User {
    readonly name:string;
    readonly age:number
}

const user: Readonly <User> = {
    name:"moahmmed",
    age:21
}

// user.name ="shaizan";

// this don't let u update any internal values of a n object or and array


// [readonly]

// we can give individual or for the whole thing --> Readolny < typeName >
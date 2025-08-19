// Custom type we can use anyware rahter than repeting the same logic in diff place
// use interface fot that

// If u want to have a optional feild in the interface that might user ca add or not u can use the --> ?

interface userType {
    name:string,
    lastname:string,
    age:number,
    address?:{                // ? --> this specifies that the user can have the adress or may not be so it does not check for the type safety in the greet dunction even though i havent given the adress in the [let user]
        state:string,
        country?:string        // u can also make internally oprional by using the ? operation 
    }
}

function greet(user:userType){
    console.log(`Hello ${user.name}`)
}

let user ={
    name:"mohammed",
    lastname:"israr",
    age:21
}

greet(user)
interface User{
    id:number;
    name:string;
    age:number;
    createdAt:Date;
}

type UserProfile = Pick <User, 'name' | 'age' >;

const displayUserProfile = (user:UserProfile)=>{
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}
interface User{
    name?:string;
    age?:number;            // ? --> this makes it optional
    email?:string;
}



type UpdateProps = Pick <User, 'name'|'email'>


type UpdatePropsOptional = Partial <UpdateProps>

function updateUser(updatedProps:UpdatePropsOptional){

}

updateUser({
    email:"123"
})
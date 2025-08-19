const express = require('express');
const app = express();
const zod = require('zod');
const jwt = require('jsonwebtoken')

const JWTSECRET = "shaizan";

app.use(express.json())

const schema = zod.object({
    username: zod.string(),
    password: zod.string()
})


const all_users = [
   {
    username :"mohammed@gmail.com",
    password :"123456",
    name : "mohammed"
   },
    {
    username :"shaizan@gmail.com",
    password :"shaizan123",
    name : "shaizan"
   },
    {
    username :"owaiz@gmail.com",
    password :"owaiz123",
    name : "owaiz"
   }
]


function userExists(username,password){
    let userExists = false;

    for(let i=0;i<all_users.length;i++){
        if(all_users[i].username === username && all_users[i].password === password){
            userExists = true;
        }
    }
    return userExists;
}

app.post('/signin',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
 
    // THIS BASICALLY TAKES THE INPUT FROM THE USER AND GENERATES THE TOKEN AFTER INPUT VALIDATION USING ZOD

    const response = schema.safeParse({username,password})
    if(!response.success){
        res.json({
            msg:"invalid inputs"
        })
    }else{

            if(!userExists(username, password)){
            return res.status(403).json({
                msg:"User dosent exist"
            });
        }
            var token = jwt.sign({username:username,password:password},JWTSECRET)
            return res.json({
                token
            });
      
        };
});


app.get('/users',(req,res)=>{
 

    const token = req.headers.authorization; // the user passes the token along with the get method wich he has recived after signin
    
        const decoded = jwt.verify(token,JWTSECRET);
        const username = decoded.username;
        
        res.json({
            users: all_users
        })


})

app.listen(3000,()=>{
    console.log("server running in the port 3000")
})
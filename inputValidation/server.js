

//Input validation is done by using ZOD library wich basically has this steps

// Step 1: Define the Schema of the input what ur expecting 
// Syntax 
//     const schema = zod.object({
//            username: zod.string(),
//            ...if any more values    
//       }) 
//
// To use this do it in any route 
//   const username = req.body.username;
//   const response = schema.safeParse(username);   This verifies is the data wich we have recived does it matches the schema wich we have given

const express = require('express');
const zod = require('zod');
const app = express();

app.use(express.json())

const schema = zod.object({
    username: zod.string(),
    password: zod.number(),
    age: zod.number()
})

app.post('/',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    const age = req.body.age;
    const response = schema.safeParse({username,password,age})
    if(!response.success){
        res.json({
            msg:"Invalid Input"
        })
    }else{
         res.send({
        response
    })
    }
   
})

app.listen(3000,()=>{
    console.log("Server is running in the port 3000")
})

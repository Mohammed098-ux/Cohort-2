const express = require('express')
const mongoose = require('mongoose')

const app = express();

app.use(express.json());

mongoose.connect("") // link of ur DB

//Every time u should need to create a model for what u are storing in thie formate

const User = mongoose.Schema('Users',{   // In this line 'Users' ---> This will be created as a table/collections for Users
    username: String,
    password: String,
    name: String
});



app.post('/user',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    const user = new User({                    // Adding the new user to the db
    email: username,
    password: password
});

  user.save(); 

})
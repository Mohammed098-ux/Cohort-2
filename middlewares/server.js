const express = require('express');
const app = express();


const userMiddleware = require('./userMiddleware')
const kidneyMiddleware = require('./kidneyMiddleware')

app.use(express.json());

app.get('/health-checkup',userMiddleware,kidneyMiddleware,function(req,res){

  res.json({
    msg:"Your kidney is fine"
  })
  
})

  
app.listen(3000,function(){
  console.log("Server is running at port 3000")
})
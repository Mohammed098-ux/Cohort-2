const express = require('express')

const app =express();
app.use(express.json());

const users =[{
    name:"john",
    kidneys:[{  
        healthy:false
    }]
}]

//data is sent or come in the form of query 
app.get('/',function(req,res){
    const johnKidneys = users[0].kidneys
    const numberOfkidneys = johnKidneys.length
 
    let numberOfHealthykidneys = 0;
    for(let i =0 ;i<johnKidneys.length;i++){
        if(johnKidneys[i].healthy){
            numberOfHealthykidneys = numberOfHealthykidneys+1
        }
    }
    const numberOfUnHealthykidneys = numberOfkidneys - numberOfHealthykidneys;
    res.json({
         numberOfkidneys ,
         numberOfkidneys,
         numberOfHealthykidneys,
         numberOfUnHealthykidneys 
    })
})

//data in the form of body

app.post('/',function(req,res){
 const isHealthy = req.body.isHealthy;
 users[0].kidneys.push({
    healthy:isHealthy
 })
 res.json({message:"Done"})
})

//data is espected in the formof params in such as id 
app.put('/',function(req,res){
    if(isThereAtleastOneUnhealthyKidney()){
          for(let i=0;i<users[0].kidneys.length;i++){
        users[0].kidneys[i].healthy = true;
    }
    res.json({
        message:"updated"
    })
    }else{
        res.status(411).json({
            message:"No unhealthy"
        })
    }
})

app.delete('/',function(req,res){

   if(isThereAtleastOneUnhealthyKidney()){
     const newkidneys = [];
    for(let i=0;i<users[0].kidneys.length;i++){
        if(users[0].kidneys[i].healthy){
            newkidneys.push({
                healthy:true
            })
        }     
    }
    users[0].kidneys = newkidneys;
    res.json({msg:"done"})
   }else{
    res.status(400).json({
        msg:"no unhealthy"
    });
   }
  
})

function isThereAtleastOneUnhealthyKidney(){
    let atleastOneUnhealthyKidney = false;
     for(let i=0;i<users[0].kidneys.length;i++){
        if(!users[0].kidneys[i].healthy){
          atleastOneUnhealthyKidney = true;
        }  
    }
    return atleastOneUnhealthyKidney
   }

//global catches If there is an execption this will be returned to the end user

app.use((err,req,res,next)=>{
    req.json({
        msg:"Something is up with our server"
    })
})

app.listen(3000,()=>{
    console.log("Server Running in the port 3000")
})
import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
       const res = await mongoose.connect("mongodb+srv://mohammedshaizan789:wcM0DSXpC8pe8P2a@cluster0.6febm.mongodb.net/SecondBrain")
       console.log("Database connected")
    }catch(err){
        console.error(`Error: ${err}`)
    }
}

export default connectDB;
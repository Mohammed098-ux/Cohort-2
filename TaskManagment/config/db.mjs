import mongoose from "mongoose"

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb+srv://mohammedshaizan789:38P4wOdaRhIyk5rT@cluster0.6febm.mongodb.net/ExpenseDB")
        console.log("MongoDB connected")
    }catch(error){
        console.log(`Error: ${error.message}`)
    }
}

export default connectDB;
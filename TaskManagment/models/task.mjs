import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean
    }
})

const taskModel = mongoose.Schema('Tasks',taskSchema)
export default taskModel;
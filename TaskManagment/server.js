import express from 'express'
import connectDB from './config/db.mjs'


const app = express();
app.use(express.json());

connectDB();


app.listen(3000,()=>{
    console.log("Server running at port 3000")
})
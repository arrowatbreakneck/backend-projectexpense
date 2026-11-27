import dotenv from "dotenv";
import mongoose from "mongoose";
 
dotenv.config();

const connectDB = async(req,res)=>{
    try{
        await mongoose.connect(process.env.DB);
        console.log("successfully connected to database");
    } catch(error){
        console.log(error);
    }
} 

export default connectDB;
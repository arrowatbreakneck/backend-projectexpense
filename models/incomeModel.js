import mongoose from "mongoose";

const incomeSchema = new mongoose.Schema({
    income:{
        type:Number,
        required:true
    },
    duration:{
        type:String,
        required:true
    },
     UserId:{type:mongoose.Schema.Types.ObjectId,ref:"newUser",required:true,unique: true},
});

const income =  mongoose.model("income",incomeSchema);

export default income;
import mongoose from "mongoose";
const newExpenseScheme = new mongoose.Schema({
amount:{type:Number,require:true},
date:{type:Date,default:Date.now},
category:{type:String,require:true},
UserId:{type:mongoose.Schema.Types.ObjectId,ref:"newUser",require:true}
});
const expenses = mongoose.model("expenses",newExpenseScheme);
export default expenses;
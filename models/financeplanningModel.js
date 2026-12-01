import mongoose from "mongoose"
const financeplan = new mongoose.Schema({
     requiredAmount:{type:Number,require:true},
    duration:{type:String,require:true},
    goal:{type:String,require:true},
    UserId:{type:mongoose.Schema.Types.ObjectId,reference:"newUser",require:true}
   
});

const financePlanning = mongoose.model("financePlaning",financeplan);

export default financePlanning;
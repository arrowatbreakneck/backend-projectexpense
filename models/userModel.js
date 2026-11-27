import mongoose from "mongoose";
const newUserschema = new mongoose.Schema({
    fullname:{type:String,require:true},
    email:{
        type:String,require:true,unique:true
    },password:{
        type:String,require:true
    },profilePic:{type:String,default:""}
});
const newUser = mongoose.model("newUser",newUserschema);

export default newUser;
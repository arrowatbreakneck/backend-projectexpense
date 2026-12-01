import financePlanning from "../models/financeplanningModel.js";

const planfin =async(req,res)=>{
   try{
 const{goal, requiredAmount,duration}= req.body;
    const newGoal = new financePlanning({
        goal,requiredAmount,duration,
        UserId:req.user.id
    });
    await newGoal.save();
    console.log(newGoal);
   }catch(error){
    console.log("a prob in finance planning")
    console.log(error);
   }
};

export default planfin;
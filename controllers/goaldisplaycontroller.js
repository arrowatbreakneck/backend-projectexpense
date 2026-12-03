import financePlanning from "../models/financeplanningModel.js";

const goalDisplay =async(req,res)=>{
    try{
        const displayGoals =await financePlanning.find({
        UserId:req.user.id
    })
    res.status(200).json(displayGoals);

    }catch(error){
res.status(404).json({
    message:"not found"
})
    }

}

export default goalDisplay;
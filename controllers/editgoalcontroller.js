import financePlanning from "../models/financeplanningModel";

const goalupdate =async(req,res)=>{
    try{
        const {_id,requiredAmount, duration,goal} = req.body;
await financePlanning.findByIdAndUpdate(updategoal);
if(!updategoal){
    res.status(404).jason({
        message:"updatedoesnt happen"
    })
}
    }catch(error){
        console.log(error);
    }
}

export default goalupdate;
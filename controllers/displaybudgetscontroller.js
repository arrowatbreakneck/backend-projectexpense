import budgets from "../models/budgetModel.js";

const displaybudget = async(req,res)=>{
try{

const budgetDisplay = await budgets.find(
   { UserId:req.user.id,}
);
return res.status(200).json(budgetDisplay);
}catch(error){
res.status(500).json({message:"error"});
}


};

export default displaybudget;
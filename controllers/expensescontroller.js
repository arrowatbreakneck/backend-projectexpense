import expenses from "../models/newExpensesModel.js";
const addingExpense = async(req,res)=>{
   try{
    const{amount,date,category} = req.body ;
 const newexpense = new expenses({amount,
      date,
      category,
      UserId: req.user.id });
    await newexpense.save();
    console.log(newexpense);
    res.status(201).json({message:"expense added sucessfully"});
   }catch(error){
   res.status(500).json({message:"error occured"});
   }
}

export default addingExpense;
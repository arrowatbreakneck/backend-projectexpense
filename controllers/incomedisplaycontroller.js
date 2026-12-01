import income from "../models/incomeModel.js";

const displayIncome =async(req,res)=>{

    try{
        const incomeDisplay = await income.findOne({
            UserId:req.user.id
        })
        return res.status(200).json(incomeDisplay);
        if(!incomeDisplay){
            res.status(402).json({
                "message":"income not found"
            })
        }

    }catch(error){
        console.log(error)
res.status(404).json({
    message:"not found"
})
    }
    
}

export default displayIncome;
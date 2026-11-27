import newUser from "../models/userModel.js";

const profileUpdate = async(req,res)=>{
    try{
       const updateData = {};
if (fullname) updateData.fullname = fullname;
if (profilePic) updateData.profilePic = profilePic;
    const proUpdate =await newUser.findByIdAndUpdate(
        req.user.id,
        updateData,
{new:true,runValidators:true}
    ).select("-password");
    if(!proUpdate) {return res.status(200).json({message:"update dint work"})} 
    res.json(proUpdate);
    }catch(error){
        res.status(200).json({message:"something went wrong"})
    }
};

export default profileUpdate;
import jwt from "jsonwebtoken";
console.log("Auth middleware triggered");
const authmiddleware = (req,res,next)=>{
    const authheader= req.header("Authorization");
    if(!authheader) 
        return  res.status(401).json({message:"token not available sorry!"})
    const token = authheader.replace("Bearer ","");
      
    
    try{
        const extractId = jwt.verify(token.trim(),process.env.JWT_SECRET);
        req.user = extractId;
         console.log("Decoded JWT payload:", extractId);
        // console.log("userID:",extractId.id)
        next();
    }catch(error){
        res.status(401).json({message:"invalid token provided"})
    }
};

export default authmiddleware;
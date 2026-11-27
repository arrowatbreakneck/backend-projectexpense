import newUser from "../models/userModel.js";
import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken"
const signup = async (req, res) => {
  try {
   const existingprofile = await newUser.findOne({ fullname:req.body.fullname });
    if (existingprofile) return res.status(400).json({ message: "username already exists" });

    const existingUser = await newUser.findOne({ email:req.body.email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

   const salt = bcrypt.genSaltSync(10);
   const hashed = bcrypt.hashSync(req.body.password,salt);
    req.body.password = hashed ;
     const user = new newUser(req.body)
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default signup;
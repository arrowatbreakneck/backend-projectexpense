// import loginUser from "../models/loginModel";
import jwt from "jsonwebtoken";
import newUser from "../models/userModel.js";
import bcrypt from "bcryptjs";

const login = async (req, res) => {
  try {
    // console.log("Login request body:", req.body);

    const checkUser = await newUser.findOne({ email: req.body.email });
    // console.log("User found:", checkUser);

    if (!checkUser) {
      return res.status(400).json({ message: "User not found" });
    }

    // console.log("Stored password:", checkUser.password);
    // console.log("Entered password:", req.body.password);

    const compare = bcrypt.compareSync(req.body.password, checkUser.password);
   

    if (!compare) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    console.log("JWT_SECRET:", process.env.JWT_SECRET);

    const token = jwt.sign(
      { id: checkUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // console.log("Generated token:", token);

    return res.json({ message: "login", token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default login;
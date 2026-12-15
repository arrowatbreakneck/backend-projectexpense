
import newUser from "../models/userModel.js";
import bcrypt from "bcryptjs";


const signup = async (req, res) => {
  try {
    const existingprofile = await newUser.findOne({
      fullname: req.body.fullname
    });

    if (existingprofile) {
      return res.status(400).json({
        message: "username already exists"
      });
    }

    const existingUser = await newUser.findOne({
      email: req.body.email.trim().toLowerCase()
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashed = bcrypt.hashSync(req.body.password, salt);

    req.body.password = hashed;

    const user = new newUser(req.body);
    await user.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};
export const signOut = async (req, res) => {
  try {
    const { password } = req.body;

    
    const userId = req.user.id;

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Please enter your password."
      });
    }

    
    const user = await newUser.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password. Please try again."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Signed out successfully."
    });

  } catch (error) {
    console.error("Signout error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error."
    });
  }
};

export const checkEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const existingUser = await newUser.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingUser) {
      return res.status(200).json("exist");
    }

    return res.status(200).json("no its new email");

  } catch (err) {
    console.error("Check email error:", err);

    return res.status(500).json({
      message: "Unable to check email"
    });
  }
};

export default signup;

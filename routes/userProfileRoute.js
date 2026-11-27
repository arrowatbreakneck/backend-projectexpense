import express from "express";
import authmiddleware from "../middleware/authmiddleware.js";
import userProfile from "../controllers/userProfilecontroller.js";
import profileUpdate from "../controllers/profileUpdatecontroller.js";
const profileRouter = express.Router();
profileRouter.get("/userProfile",authmiddleware,userProfile);
profileRouter.put("/updateProfile",authmiddleware,profileUpdate);

export default profileRouter ; 
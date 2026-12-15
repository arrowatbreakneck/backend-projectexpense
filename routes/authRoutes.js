import express from "express";
import signup from "../controllers/Authcontroller.js";
import login from "../controllers/logincontroller.js";
import { checkEmail } from "../controllers/Authcontroller.js";
import { signOut } from "../controllers/Authcontroller.js";
import authmiddleware from "../middleware/authmiddleware.js";
const router = express.Router();

router.post("/Signup",signup);
router.post("/login",login);
router.post("/checkemail",checkEmail);
router.post("/signOut",authmiddleware,signOut);


export default router;
import express from "express";
import signup from "../controllers/Authcontroller.js";
import login from "../controllers/logincontroller.js";
import { checkEmail } from "../controllers/Authcontroller.js";
const router = express.Router();

router.post("/Signup",signup);
router.post("/login",login);
router.post("/checkemail",checkEmail);


export default router;
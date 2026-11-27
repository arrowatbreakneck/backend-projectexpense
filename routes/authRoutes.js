import express from "express";
import signup from "../controllers/Authcontroller.js";
import login from "../controllers/logincontroller.js";

const router = express.Router();

router.post("/Signup",signup);
router.post("/login",login);

export default router;
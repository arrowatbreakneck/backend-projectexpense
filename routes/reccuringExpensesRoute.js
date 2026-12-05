import express from "express";
import authmiddleware from "../middleware/authmiddleware.js";
import { addRecc } from "../controllers/reccuringExpensecontroller.js";

const Reccuringrouter = express.Router();

Reccuringrouter.post("/addRecc", authmiddleware, addRecc);

export default Reccuringrouter;
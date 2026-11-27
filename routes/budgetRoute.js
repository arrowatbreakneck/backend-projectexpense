import authmiddleware from "../middleware/authmiddleware.js";
import addingBudget from "../controllers/budgetcontroller.js";
import displaybudget from "../controllers/displaybudgetscontroller.js";
import express from "express";
const budgetRouter = express.Router();
budgetRouter.post("/createNewbudget",authmiddleware,addingBudget);
budgetRouter.get("/displaybudgets",authmiddleware,displaybudget);

export default budgetRouter;
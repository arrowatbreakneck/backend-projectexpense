import authmiddleware from "../middleware/authmiddleware.js";
import addingExpense from "../controllers/expensescontroller.js";
import displayExpense from "../controllers/displayExpensecontroller.js";
import express from "express";
const expenserouter = express.Router()

expenserouter.post("/addingExpense",authmiddleware,addingExpense);
expenserouter.get("/displayingExpense",authmiddleware,displayExpense);

export default expenserouter;
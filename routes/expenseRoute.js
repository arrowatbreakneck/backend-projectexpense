import authmiddleware from "../middleware/authmiddleware.js";
import addingExpense from "../controllers/expensescontroller.js";
import displayExpense from "../controllers/displayExpensecontroller.js";
import editExpense from "../controllers/editexpensecontroller.js";
import deleteExpense from "../controllers/deleteexpensecontroller.js";
import express from "express";
const expenserouter = express.Router()

expenserouter.post("/addingExpense",authmiddleware,addingExpense);
expenserouter.get("/displayingExpense",authmiddleware,displayExpense);
expenserouter.put("/updateexpense",authmiddleware,editExpense);
expenserouter.delete("/deleteexpense",authmiddleware,deleteExpense);
export default expenserouter;
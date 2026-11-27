import express from "express";
import authmiddleware from "../middleware/authmiddleware.js";
import incomeadding from "../controllers/addingIncomecontroller.js";
import updateIncome from "../controllers/incomeUpdatecontroller.js";
const incomeRouter = express.Router();

incomeRouter.post("/addingincome",authmiddleware,incomeadding);
incomeRouter.put("/updateInc",authmiddleware,updateIncome);

export default incomeRouter;

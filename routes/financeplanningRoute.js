import authmiddleware from "../middleware/authmiddleware.js";
import express from "express";
import planfin from "../controllers/financeplanningcontroller.js";
import goalDisplay from "../controllers/goaldisplaycontroller.js";
import updateGoals from "../controllers/editgoalcontroller.js";
import deleteGoals from "../controllers/deletegoalcontroller.js";

const finplanRoute = express.Router();

finplanRoute.post("/finplanning",authmiddleware,planfin);
finplanRoute.get("/getGoals",authmiddleware,goalDisplay);
finplanRoute.put("/updateGoal",authmiddleware,updateGoals);
finplanRoute.delete("/deleteGoal",authmiddleware,deleteGoals);


export default finplanRoute;
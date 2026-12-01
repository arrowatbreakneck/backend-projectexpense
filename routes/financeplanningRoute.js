import authmiddleware from "../middleware/authmiddleware.js";
import express from "express";
import planfin from "../controllers/financeplanningcontroller.js";
import goalDisplay from "../controllers/goaldisplaycontroller.js";

const finplanRoute = express.Router();

finplanRoute.post("/finplanning",authmiddleware,planfin);
finplanRoute.get("/getGoals",authmiddleware,goalDisplay);

export default finplanRoute;
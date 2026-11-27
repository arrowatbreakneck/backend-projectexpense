import authmiddleware from "../middleware/authmiddleware.js";
import express from "express";
import planfin from "../controllers/financeplanningcontroller.js";

const finplanRoute = express.Router();

finplanRoute.post("/finplanning",authmiddleware,planfin);

export default finplanRoute;
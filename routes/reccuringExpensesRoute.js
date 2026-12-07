import express from "express";
import authmiddleware from "../middleware/authmiddleware.js";
import { addRecc } from "../controllers/reccuringExpensecontroller.js";
import getReccings from "../controllers/displayreccuringcontroller.js";
import editReccurings from "../controllers/updatereccuringcontroller.js";
import deleteReccuring from "../controllers/deletereccuringcontroller.js";

const Reccuringrouter = express.Router();

Reccuringrouter.post("/addRecc", authmiddleware, addRecc);
Reccuringrouter.get("/getRecc",authmiddleware,getReccings);
Reccuringrouter.put("/editReccurings",authmiddleware,editReccurings);
Reccuringrouter.delete("/deleteReccuring",authmiddleware,deleteReccuring);


export default Reccuringrouter;
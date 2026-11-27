import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./database/dbconfig.js";
import expenserouter from "./routes/expenseRoute.js";
import profileRouter from "./routes/userProfileRoute.js";
import budgetRouter from "./routes/budgetRoute.js";
import finplanRoute from "./routes/financeplanningRoute.js";
import incomeRouter from "./routes/incomeRoutes.js";
import dns from "node:dns";  
dns.setServers(["8.8.8.8","1.1.1.1"]);
dotenv.config();
connectDB();

const app = express();
 app.use(express.json());

 
 app.use(cors({
  origin: "   http://localhost:5173"  
}));

app.use("/api/auth",authRoutes);
app.use("/api/exp",expenserouter);
app.use("/api/profile",profileRouter);
app.use("/api/budget",budgetRouter);
app.use("/api/finplan",finplanRoute);
app.use("/api/income",incomeRouter);

app.listen(8000,()=>{
    console.log("server is running")
});
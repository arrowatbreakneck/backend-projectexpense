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
import Reccuringrouter from "./routes/reccuringExpensesRoute.js";
import startRecurringExpenseCron from "./cron/recurringExpenseCron.js";
import dns from "node:dns";  
dns.setServers(["8.8.8.8","1.1.1.1"]);
dotenv.config();


const app = express();
 app.use(express.json());

 
 app.use(cors({
  origin: " http://localhost:5173"  
}));

app.use("/api/auth",authRoutes);
app.use("/api/exp",expenserouter);
app.use("/api/profile",profileRouter);
app.use("/api/budget",budgetRouter);
app.use("/api/finplan",finplanRoute);
app.use("/api/income",incomeRouter);
app.use("/api/recc", Reccuringrouter);

app.listen(8000, async () => {
  console.log("Server started on port 8000");

  try {
    await connectDB();

    console.log("MongoDB connected successfully");

    // Start recurring EMI cron
    startRecurringExpenseCron();

  } catch (error) {
    console.log("Database connection error:", error);
  }
});
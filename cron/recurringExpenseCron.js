import cron from "node-cron";
import {processRecurringExpenses} from "../controllers/recurringExpenseController.js";

const startRecurringExpenseCron = () => {
  cron.schedule("* * * * *", async () => {
    console.log("Checking recurring EMI payments...");

    await processRecurringExpenses();
  });

  console.log("Recurring EMI cron job started.");
};

export default startRecurringExpenseCron;
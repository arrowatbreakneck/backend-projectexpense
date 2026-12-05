import cron from "node-cron";
import {
  processRecurringExpenses,
} from "../controllers/reccuringExpensecontroller.js";

let recurringCronTask = null;

const startRecurringExpenseCron = () => {
  // Prevent multiple cron jobs from starting.
  if (recurringCronTask) {
    console.log("Recurring EMI cron is already running.");
    return;
  }

  recurringCronTask = cron.schedule("* * * * *", async () => {
    console.log("Checking recurring EMI payments...");
    await processRecurringExpenses();
  });

  console.log("Recurring EMI cron job started.");
};

export default startRecurringExpenseCron;

import reccuringExpense from "../models/reccuringModel.js";
import expenses from "../models/newExpensesModel.js";
import startRecurringExpenseCron from "../cron/recurringExpenseCron.js";


// ==========================================
// ADD RECURRING EMI
// ==========================================

const addRecc = async (req, res) => {
  try {
    const {
      amount,
      numberofPayments,
      dateofEmi,
      EmiIntrivals,
    } = req.body;

    // Validate required fields
    if (
      amount === undefined ||
      amount === "" ||
      !numberofPayments ||
      !dateofEmi ||
      !EmiIntrivals
    ) {
      return res.status(400).json({
        message: "Please provide all EMI details.",
      });
    }

    const emiAmount = Number(amount);
    const payments = Number(numberofPayments);
    const firstEmiDate = new Date(dateofEmi);

    if (!Number.isFinite(emiAmount) || emiAmount <= 0) {
      return res.status(400).json({
        message: "Please enter a valid EMI amount.",
      });
    }

    if (!Number.isInteger(payments) || payments <= 0) {
      return res.status(400).json({
        message: "Number of payments must be a positive whole number.",
      });
    }

    if (Number.isNaN(firstEmiDate.getTime())) {
      return res.status(400).json({
        message: "Please provide a valid EMI date.",
      });
    }

    const allowedIntervals = [
      "daily",
      "weekly",
      "monthly",
      "quarterly",
      "yearly",
    ];

    if (!allowedIntervals.includes(EmiIntrivals)) {
      return res.status(400).json({
        message: "Invalid EMI interval.",
      });
    }

    // Create recurring EMI
    const newRecurringExpense = new reccuringExpense({
      amount: emiAmount,
      numberofPayments: payments,
      remainingPayments: payments,
      dateofEmi: firstEmiDate,
      nextDueDate: firstEmiDate,
      EmiIntrivals,
      UserId: req.user.id,
      active: true,
    });

    // Save recurring EMI in MongoDB
    await newRecurringExpense.save();

    // Start cron only after successful submission
    startRecurringExpenseCron();

    return res.status(201).json({
      message: "Recurring EMI added successfully.",
      recurringExpense: newRecurringExpense,
    });

  } catch (error) {
    console.log("Error adding recurring EMI:", error);

    return res.status(500).json({
      message: "Error occurred while adding recurring EMI.",
      error: error.message,
    });
  }
};


// ==========================================
// CALCULATE NEXT EMI DATE
// ==========================================

const addInterval = (date, interval) => {
  const nextDate = new Date(date);

  if (interval === "daily") {
    nextDate.setDate(nextDate.getDate() + 1);
    return nextDate;
  }

  if (interval === "weekly") {
    nextDate.setDate(nextDate.getDate() + 7);
    return nextDate;
  }

  let monthsToAdd = 0;

  if (interval === "monthly") {
    monthsToAdd = 1;
  } else if (interval === "quarterly") {
    monthsToAdd = 3;
  } else if (interval === "yearly") {
    monthsToAdd = 12;
  }

  const originalDay = nextDate.getDate();

  nextDate.setDate(1);
  nextDate.setMonth(nextDate.getMonth() + monthsToAdd);

  const lastDayOfMonth = new Date(
    nextDate.getFullYear(),
    nextDate.getMonth() + 1,
    0
  ).getDate();

  nextDate.setDate(Math.min(originalDay, lastDayOfMonth));

  return nextDate;
};


// ==========================================
// PROCESS RECURRING EMI EXPENSES
// ==========================================

const processRecurringExpenses = async () => {
  try {
    const now = new Date();

    // Find all due recurring EMI schedules
    const dueRecurringExpenses = await reccuringExpense.find({
      active: true,
      remainingPayments: { $gt: 0 },
      nextDueDate: { $lte: now },
    });

    for (const item of dueRecurringExpenses) {

      // Reload latest recurring schedule
      let current = await reccuringExpense.findById(item._id);

      while (
        current &&
        current.active &&
        current.remainingPayments > 0 &&
        current.nextDueDate <= now
      ) {

        const dueDate = new Date(current.nextDueDate);

        // Create expense for the due EMI
        try {
          await expenses.create({
            amount: current.amount,
            date: dueDate,
            category: "Recurring EMI",
            UserId: current.UserId,
            recurringExpenseId: current._id,
            recurringDueDate: dueDate,
          });

          console.log(
            `EMI expense added successfully: ₹${current.amount}`
          );

        } catch (error) {

          // Ignore duplicate EMI expense
          if (error.code === 11000) {
            console.log("Duplicate EMI detected. Skipping expense.");
          } else {
            // Do not update payment count if expense creation failed
            throw error;
          }
        }

        // Check whether this is the final payment
        const isLastPayment = current.remainingPayments === 1;

        // Calculate next EMI date
        const nextDate = isLastPayment
          ? dueDate
          : addInterval(dueDate, current.EmiIntrivals);

        // Update recurring EMI schedule
        const updated = await reccuringExpense.updateOne(
          {
            _id: current._id,
            nextDueDate: dueDate,
            remainingPayments: { $gt: 0 },
            active: true,
          },
          {
            $inc: {
              remainingPayments: -1,
            },
            $set: {
              nextDueDate: nextDate,
              ...(isLastPayment
                ? { active: false }
                : {}),
            },
          }
        );

        // If another cron execution updated this schedule,
        // reload the latest data
        if (updated.modifiedCount === 0) {
          current = await reccuringExpense.findById(item._id);
          continue;
        }

        // Reload updated schedule
        current = await reccuringExpense.findById(item._id);
      }
    }

    if (dueRecurringExpenses.length > 0) {
      console.log(
        `Processed recurring EMI schedules: ${dueRecurringExpenses.length}`
      );
    }

  } catch (error) {
    console.log(
      "Error processing recurring EMI expenses:",
      error
    );
  }
};


export {
  addRecc,
  processRecurringExpenses,
};

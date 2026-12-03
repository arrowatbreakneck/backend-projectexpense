import recurringExpense from "../models/recurringExpenseModel.js";
import expenses from "../models/newExpensesModel.js";


const addRecc = async (req, res) => {
  try {
    const {
      amount,
      numberofPayments,
      dateofEmi,
      EmiIntrivals,
    } = req.body;

   
    if (
      amount === undefined ||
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

    const newRecurringExpense = new recurringExpense({
      amount: emiAmount,
      numberofPayments: payments,
      remainingPayments: payments,
      dateofEmi: firstEmiDate,
      nextDueDate: firstEmiDate,
      EmiIntrivals,
      UserId: req.user.id,
      active: true,
    });

    await newRecurringExpense.save();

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

  // Preserve the day where possible.
  // For example, January 31 -> February 28/29.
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



const processRecurringExpenses = async () => {
  try {
    const now = new Date();

    const dueRecurringExpenses = await recurringExpense.find({
      active: true,
      remainingPayments: { $gt: 0 },
      nextDueDate: { $lte: now },
    });

    for (const item of dueRecurringExpenses) {
      // Reload the schedule before processing each payment.
      let current = await recurringExpense.findById(item._id);

      while (
        current &&
        current.active &&
        current.remainingPayments > 0 &&
        current.nextDueDate <= now
      ) {
        const dueDate = new Date(current.nextDueDate);

        try {
          // Create the corresponding expense.
          await expenses.create({
            amount: current.amount,
            date: dueDate,
            category: "Recurring EMI",
            UserId: current.UserId,
            recurringExpenseId: current._id,
            recurringDueDate: dueDate,
          });
        } catch (error) {
          // If this payment was already created, don't create it again.
          if (error.code !== 11000) {
            throw error;
          }
        }

        const isLastPayment = current.remainingPayments === 1;

        const nextDate = isLastPayment
          ? dueDate
          : addInterval(dueDate, current.EmiIntrivals);

        
        const updated = await recurringExpense.updateOne(
          {
            _id: current._id,
            nextDueDate: dueDate,
            remainingPayments: { $gt: 0 },
          },
          {
            $inc: { remainingPayments: -1 },
            $set: {
              nextDueDate: nextDate,
              ...(isLastPayment ? { active: false } : {}),
            },
          }
        );

        if (updated.modifiedCount === 0) {
          // Another cron execution may have updated this schedule.
          current = await recurringExpense.findById(item._id);
          continue;
        }

        current = await recurringExpense.findById(item._id);
      }
    }

    if (dueRecurringExpenses.length > 0) {
      console.log(
        `Processed recurring EMI schedules: ${dueRecurringExpenses.length}`
      );
    }
  } catch (error) {
    console.log("Error processing recurring EMI expenses:", error);
  }
};

export  { addRecc, processRecurringExpenses };
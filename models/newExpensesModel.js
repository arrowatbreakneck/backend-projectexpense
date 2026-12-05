import mongoose from "mongoose";

const newExpenseScheme = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },

  date: {
    type: Date,
    default: Date.now,
  },

  category: {
    type: String,
    required: true,
  },

  UserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "newUser",
    required: true,
  },

  recurringExpenseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "recurringExpense",
  },

  recurringDueDate: {
    type: Date,
  },
});

newExpenseScheme.index(
  {
    recurringExpenseId: 1,
    recurringDueDate: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      recurringExpenseId: { $exists: true },
      recurringDueDate: { $exists: true },
    },
  }
);
const expenses = mongoose.model("expenses", newExpenseScheme);

export default expenses;
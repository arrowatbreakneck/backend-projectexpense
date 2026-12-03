
import mongoose from "mongoose";

const reccuringSchema = new mongoose.Schema({
    amount: {
      type: Number,
      required: true,
    },

    numberofPayments: {
      type: Number,
      required: true,
    },

    remainingPayments: {
      type: Number,
      required: true,
    },

    dateofEmi: {
      type: Date,
      required: true,
    },

    nextDueDate: {
      type: Date,
      required: true,
    },

    EmiIntrivals: {
      type: String,
      enum: ["daily", "weekly", "monthly", "quarterly", "yearly"],
      required: true,
    },

    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "newUser",
      required: true,
    },

    active: {
      type: Boolean,
      default: true,
    },
},{timestamp:true});

const reccuringExpense = mongoose.model("reccuringExpense",reccuringSchema);

export default reccuringExpense;
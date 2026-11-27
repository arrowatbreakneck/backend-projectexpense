import mongoose from "mongoose";

const budgetingSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  category: {
    type: String,
    required: true,
    
  },
  period: {
    type: String,
    enum: ["Weekly", "Monthly", "Yearly"],
    required: true
  },
  UserId: {
    type: mongoose.Schema.Types.ObjectId,ref: "newUser",required: true
  }
});

const budgets = mongoose.model("budgets", budgetingSchema);

export default budgets;
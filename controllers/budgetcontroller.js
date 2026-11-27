
import budgets from "../models/budgetModel.js";

const addingBudget = async (req, res) => {
  try {
    const { budgets: budgetList } = req.body;

    if (!Array.isArray(budgetList) || budgetList.length === 0) {
      return res.status(400).json({
        message: "Please provide at least one budget"
      });
    }

    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "User authentication required"
      });
    }

    for (const budget of budgetList) {
      if (
        !budget.category ||
        !budget.period ||
        !Number.isFinite(Number(budget.amount)) ||
        Number(budget.amount) <= 0
      ) {
        return res.status(400).json({
          message: "Each budget needs a valid category, period, and amount"
        });
      }
    }

    const newBudgets = budgetList.map(
      ({ amount, category, period }) => ({
        amount: Number(amount),
        category,
        period,
        UserId: userId
      })
    );

    const savedBudgets = await budgets.insertMany(newBudgets);

    return res.status(201).json({
      message: "Budgets saved successfully",
      budgets: savedBudgets
    });
  } catch (error) {
    console.error("Error adding budgets:", error);

    return res.status(500).json({
      message: "Error adding budgets",
      error: error.message
    });
  }
};

export default addingBudget;

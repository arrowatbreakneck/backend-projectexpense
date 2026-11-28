import budgets from "../models/budgetModel.js";

const updatebudget = async (req, res) => {
  try {
    const { budgetId, amount, period } = req.body;

    // Check required fields
    if (!budgetId || amount === undefined || !period) {
      return res.status(400).json({
        message: "Budget ID, amount and period are required.",
      });
    }

    // Update the budget
    const updatedBudget = await budgets.findByIdAndUpdate(
      budgetId,
      {
        amount: amount,
        period: period,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    // Budget not found
    if (!updatedBudget) {
      return res.status(404).json({
        message: "Budget not found.",
      });
    }

    // Success
    return res.status(200).json({
      message: "Budget updated successfully.",
      budget: updatedBudget,
    });

  } catch (error) {
    console.error("Update budget error:", error);

    return res.status(500).json({
      message: "Unable to update budget.",
      error: error.message,
    });
  }
};

export default updatebudget;
import budgets from "../models/budgetModel.js";

const budgetDelete = async (req, res) => {
  try {
    const { budgetId } = req.body;

    
    if (!budgetId) {
      return res.status(400).json({
        message: "Budget ID is required.",
      });
    }

    
    const deletedBudget = await budgets.findByIdAndDelete(budgetId);

    
    if (!deletedBudget) {
      return res.status(404).json({
        message: "Budget not found.",
      });
    }

    
    return res.status(200).json({
      message: "Budget deleted successfully.",
      deletedBudget,
    });

  } catch (error) {
    console.error("Delete budget error:", error);

    return res.status(500).json({
      message: "Unable to delete budget.",
      error: error.message,
    });
  }
};

export default budgetDelete;
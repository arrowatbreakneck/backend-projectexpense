import expenses from "../models/newExpensesModel.js";

const deleteExpense = async (req, res) => {
  try {
    const { _id } = req.body;

    // Validate expense ID
    if (!_id) {
      return res.status(400).json({
        message: "Expense ID is required.",
      });
    }

    // Delete only the logged-in user's expense
    const deletedExpense = await expenses.findOneAndDelete({
      _id: _id,
      UserId: req.user.id,
    });

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Expense not found.",
      });
    }

    return res.status(200).json({
      message: "Expense deleted successfully.",
      expense: deletedExpense,
    });

  } catch (error) {
    console.error("Error deleting expense:", error);

    return res.status(500).json({
      message: "Error deleting expense.",
      error: error.message,
    });
  }
};

export default deleteExpense
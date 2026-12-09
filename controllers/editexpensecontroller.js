
import expenses from "../models/newExpensesModel.js";


 const editExpense = async (req, res) => {
  try {
    const { _id, amount, category, date } = req.body;

    
    if (!_id) {
      return res.status(400).json({
        message: "Expense ID is required.",
      });
    }

    if (
      amount === undefined ||
      !category ||
      !date ||
      Number(amount) <= 0 ||
      !Number.isFinite(Number(amount))
    ) {
      return res.status(400).json({
        message: "Please provide valid expense details.",
      });
    }

    
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        message: "Please provide a valid date.",
      });
    }

    
    const updatedExpense = await expenses.findOneAndUpdate(
      {
        _id: _id,
        UserId: req.user.id,
      },
      {
        $set: {
          amount: Number(amount),
          category: category,
          date: parsedDate,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedExpense) {
      return res.status(404).json({
        message: "Expense not found.",
      });
    }

    return res.status(200).json({
      message: "Expense updated successfully.",
      expense: updatedExpense,
    });

  } catch (error) {
    console.error("Error editing expense:", error);

    return res.status(500).json({
      message: "Error updating expense.",
      error: error.message,
    });
  }
};


export default editExpense

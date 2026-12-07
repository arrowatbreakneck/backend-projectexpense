
import reccuringExpense from "../models/reccuringModel.js";


export const getReccings = async (req, res) => {
  try {
    
    const userId = req.user.id;

    
    const recurringExpenses = await reccuringExpense 
      .find({ UserId: userId })
      .sort({ createdAt: -1 });

    if (!recurringExpenses || recurringExpenses.length === 0) {
      return res.status(200).json({
        message: "No recurring expenses found.",
        recurringExpenses: [],
      });
    }

    return res.status(200).json({
      message: "Recurring expenses fetched successfully.",
      recurringExpenses,
    });

  } catch (error) {
    console.error("Error fetching recurring expenses:", error);

    return res.status(500).json({
      message: "Error fetching recurring expenses.",
      error: error.message,
    });
  }
};

export default getReccings;
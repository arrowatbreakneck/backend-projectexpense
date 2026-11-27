import expenses from "../models/newExpensesModel.js";


const displayExpense = async (req, res) => {
  try {
    const expensedisplay = await expenses.find({
      UserId: req.user.id,
    });


    return res.status(200).json(expensedisplay);
  } catch (error) {
    console.error("Error fetching expenses:", error);


    return res.status(500).json({
      message: "Failed to fetch expenses",
    });
  }
};


export default displayExpense;

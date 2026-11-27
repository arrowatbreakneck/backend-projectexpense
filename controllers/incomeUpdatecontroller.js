import income from "../models/incomeModel.js";

const updateIncome = async (req, res) => {
  try {
    const { income: incomeAmount, duration } = req.body;

    const updatedIncome = await income.findOneAndUpdate(
      {
        UserId: req.user.id,
      },
      {
        income: Number(incomeAmount),
        duration: duration,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedIncome) {
      return res.status(404).json({
        message: "Income not found",
      });
    }

    return res.status(200).json({
      message: "Income updated successfully",
      data: updatedIncome,
    });

  } catch (error) {
    console.error("Income update error:", error);

    return res.status(500).json({
      message: "Error updating income",
      error: error.message,
    });
  }
}; 
export default updateIncome
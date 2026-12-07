
import recurringExpense from "../models/recurringExpenseModel.js";


 const editReccurings = async (req, res) => {
  try {
    const {
      _id,
      amount,
      numberofPayments,
      dateofEmi,
      EmiIntrivals,
    } = req.body;

    
    if (!_id) {
      return res.status(400).json({
        message: "Recurring EMI ID is required.",
      });
    }

    
    if (
      amount === undefined ||
      numberofPayments === undefined ||
      !dateofEmi ||
      !EmiIntrivals
    ) {
      return res.status(400).json({
        message: "Please provide all EMI details.",
      });
    }

    const emiAmount = Number(amount);
    const payments = Number(numberofPayments);

    if (!Number.isFinite(emiAmount) || emiAmount <= 0) {
      return res.status(400).json({
        message: "Please enter a valid EMI amount.",
      });
    }

    if (!Number.isInteger(payments) || payments <= 0) {
      return res.status(400).json({
        message: "Number of payments must be a positive whole number.",
      });
    }

    const emiDate = new Date(dateofEmi);

    if (Number.isNaN(emiDate.getTime())) {
      return res.status(400).json({
        message: "Please enter a valid EMI date.",
      });
    }

   
    const updatedRecc = await recurringExpense.findOneAndUpdate(
      {
        _id,
        UserId: req.user.id,
      },
      {
        $set: {
          amount: emiAmount,
          numberofPayments: payments,
          dateofEmi: emiDate,
          EmiIntrivals,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedRecc) {
      return res.status(404).json({
        message: "Recurring EMI not found.",
      });
    }

    return res.status(200).json({
      message: "Recurring EMI updated successfully!",
      updatedRecc,
    });

  } catch (error) {
    console.error("Edit recurring EMI error:", error);

    return res.status(500).json({
      message: "Failed to update recurring EMI.",
      error: error.message,
    });
  }
};



export default editReccurings;
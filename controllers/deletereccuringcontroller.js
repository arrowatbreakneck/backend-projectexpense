import reccuringExpense from "../models/reccuringModel.js";

 const deleteReccuring = async (req, res) => {
  try {
    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({
        message: "Recurring EMI ID is required.",
      });
    }

    
    const deletedRecc = await reccuringExpense.findOneAndDelete({
      _id,
      UserId: req.user.id,
    });

    if (!deletedRecc) {
      return res.status(404).json({
        message: "Recurring EMI not found.",
      });
    }

    return res.status(200).json({
      message: "Recurring EMI deleted successfully!",
      deletedRecc,
    });

  } catch (error) {
    console.error("Delete recurring EMI error:", error);

    return res.status(500).json({
      message: "Failed to delete recurring EMI.",
      error: error.message,
    });
  }
};

export default deleteReccuring;
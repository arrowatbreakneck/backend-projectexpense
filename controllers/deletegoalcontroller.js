 import financePlanning from "../models/financeplanningModel.js";

export const deleteGoals = async (req, res) => {
  try {
    const { _id } = req.body;

    // Validate goal ID
    if (!_id) {
      return res.status(400).json({
        message: "Goal ID is required.",
      });
    }

    // Delete goal belonging to the logged-in user
    const deletedGoal = await financeplanning.findOneAndDelete({
      _id: _id,
      UserId: req.user.id,
    });

    // Check if goal exists
    if (!deletedGoal) {
      return res.status(404).json({
        message: "Goal not found.",
      });
    }

    return res.status(200).json({
      message: "Financial goal deleted successfully.",
      deletedGoal,
    });

  } catch (error) {
    console.error("Delete goal error:", error);

    return res.status(500).json({
      message: "Unable to delete financial goal.",
      error: error.message,
    });
  }
};

export default deleteGoals;
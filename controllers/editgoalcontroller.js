import financePlanning from "../models/financeplanningModel.js";
const updateGoals = async (req, res) => {
  try {
    const { _id, goal, requiredAmount, duration } = req.body;

    if (!_id || !goal || requiredAmount === undefined || !duration) {
      return res.status(400).json({
        message: "Please provide all goal details.",
      });
    }

    
    if (Number(requiredAmount) <= 0 || !Number.isFinite(Number(requiredAmount))) {
      return res.status(400).json({
        message: "Please enter a valid required amount.",
      });
    }

   
    const updatedGoal = await financeplanning.findOneAndUpdate(
      {
        _id: _id,
        UserId: req.user.id,
      },
      {
        $set: {
          goal: goal.trim(),
          requiredAmount: Number(requiredAmount),
          duration: duration.trim(),
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedGoal) {
      return res.status(404).json({
        message: "Goal not found.",
      });
    }

    return res.status(200).json({
      message: "Goal updated successfully.",
      updatedGoal,
    });

  } catch (error) {
    console.error("Update goal error:", error);

    return res.status(500).json({
      message: "Unable to update goal.",
      error: error.message,
    });
  }
};

export default updateGoals;
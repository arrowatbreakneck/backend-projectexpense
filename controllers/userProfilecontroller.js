import newUser from "../models/userModel.js";


const userProfile = async (req, res) => {
  try {
    const userId = req.user?.id;


    if (!userId) {
      return res.status(401).json({
        message: "User ID not found in authentication data",
      });
    }


    const findinguser = await newUser
      .findById(userId)
      .select("fullname email");


    if (!findinguser) {
      return res.status(404).json({
        message: "Sorry, user can't be found",
      });
    }


    return res.status(200).json(findinguser);
  } catch (error) {
    console.error("Error fetching profile:", error);


    return res.status(500).json({
      message: "Failed to fetch user profile",
    });
  }
};


export default userProfile;

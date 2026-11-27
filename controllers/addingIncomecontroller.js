// import income from "../models/incomeModel.js";

// const incomeadding =async (req,res) =>{
// try{
// const {income,duration,UserId}=req.body;
// const newIncome = new income({
//     income,
//     duration,
//     UserId:req.user.id
// })
// await newIncome.save();
// console.log("income added")
// }catch(error){
// res.status(500).json({message:"error"})
// }

// };

// export default incomeadding;

import income from "../models/incomeModel.js";

const incomeadding = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("Authenticated user:", req.user);

    const { income: incomeAmount, duration } = req.body;

    const newIncome = new income({
      income: Number(incomeAmount),
      duration: duration,
      UserId: req.user.id,
    });
const existingIncome = await income.findOne({
  UserId: req.user.id
});
if (existingIncome) {
  return res.status(409).json({
    message: "Income already exists for this user"
  });
}
    await newIncome.save();

    console.log("income added");

    return res.status(201).json({
      message: "Income added successfully",
      data: newIncome,
    });

  } catch (error) {
    console.error("INCOME ERROR:", error);

    return res.status(500).json({
      message: "Error adding income",
      error: error.message,
    });
  }
};

export default incomeadding;
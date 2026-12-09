import User from "../models/userModel.js";

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    return res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    return res.status(500).json({
      error: "Failed to fetch users",
      details: err.message,
    });
  }
};
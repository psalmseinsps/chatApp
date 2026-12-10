// controllers/userController.js
import express from "express";
import User from "../models/user.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route GET /api/user/get-logged-user
// @desc  Get details of the currently logged-in user
router.get("/get-logged-user", authMiddleware, async (req, res) => {
  try {
    // Retrieve the user using the userId attached by authMiddleware
    const user = await User.findOne({ _id: req.body.userId });

    return res.status(200).send({
      message: "User fetched successfully",
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});


// @route GET /api/user/get-all-users
// @desc  Get all users except the currently logged-in user
router.get("/get-all-users", authMiddleware, async (req, res) => {
  try {
    const loggedInUserId = req.body.userId;

    // Fetch all users whose _id is NOT equal ($ne) to the logged-in user's ID
    const allUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    return res.status(200).send({
      message: "All users fetched successfully",
      success: true,
      data: allUsers,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

export default router;
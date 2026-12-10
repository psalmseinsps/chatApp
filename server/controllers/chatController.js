// controllers/chatController.js
import express from "express";
import Chat from "../models/chat.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route POST /api/chat/create-new-chat
// @desc  Start a new one-on-one chat between two users
router.post("/create-new-chat", authMiddleware, async (req, res) => {
  try {
    // 1. Create a new Chat document using the request body (e.g., { members: [id1, id2] })
    const chat = new Chat(req.body);

    // 2. Persist the chat document to the database
    const savedChat = await chat.save();

    // 3. Return 201 Created with the saved chat object
    return res.status(201).send({
      message: "Chat created successfully",
      success: true,
      data: savedChat,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});


// @route GET /api/chat/get-all-chats
// @desc  Fetch all chats that include the currently logged-in user
router.get("/get-all-chats", authMiddleware, async (req, res) => {
  try {
    const loggedInUserId = req.body.userId;

    // Find all chats where the members array contains the logged-in user's ID
    const allChats = await Chat.find({
      members: { $in: [loggedInUserId] },
    });

    return res.status(200).send({
      message: "Chat fetched successfully",
      success: true,
      data: allChats,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

export default router;
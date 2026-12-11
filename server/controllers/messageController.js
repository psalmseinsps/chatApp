// controllers/messageController.js
import express from "express";
import Chat from "../models/chat.js";
import Message from "../models/message.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route POST /api/message/new-message
// @desc  Save a new message and update the chat's lastMessage and unreadMessageCount
router.post("/new-message", authMiddleware, async (req, res) => {
  try {
    // 1. Create and save the new message document in the messages collection
    const newMessage = new Message(req.body);
    const savedMessage = await newMessage.save();

    // 2. Update the parent chat's lastMessage and increment unreadMessageCount by 1
    await Chat.findOneAndUpdate(
      { _id: req.body.chatId },
      {
        lastMessage: savedMessage._id,
        $inc: { unreadMessageCount: 1 },
      }
    );

    // 3. Return 201 Created with the saved message
    return res.status(201).send({
      message: "Message sent successfully",
      success: true,
      data: savedMessage,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

// @route GET /api/message/get-all-messages/:chatId
// @desc  Fetch all messages for a specific chat sorted in ascending order by createdAt
router.get("/get-all-messages/:chatId", authMiddleware, async (req, res) => {
  try {
    const allMessages = await Message.find({
      chatId: req.params.chatId,
    }).sort({ createdAt: 1 });

    return res.status(200).send({
      message: "Messages fetched successfully",
      success: true,
      data: allMessages,
    });
  } catch (error) {
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

export default router;
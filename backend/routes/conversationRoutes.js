const express = require("express");
const Conversation = require("../models/Conversation");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

// router.use(authMiddleware);

/**
 * Create or get conversation
 */

// BACKEND (GOOD):

router.post("/", auth, async (req, res) => {
  try {
    // senderId comes from TOKEN
    const senderId = req.user.id;
    //  receiverId comes from request
    const { receiverId } = req.body;
    
    console.log("Creating conversation between:", {
      fromToken: senderId,
      fromRequest: receiverId
    });
    
    // Check if receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ error: "User not found" });
    }
    
    // Check if conversation already exists
    const existingConversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] }
    });
    
    if (existingConversation) {
      return res.json(existingConversation);
    }
    
    // Create new conversation
    const conversation = new Conversation({
      participants: [senderId, receiverId]
    });
    
    await conversation.save();
    
    res.status(201).json({
      _id: conversation._id,
      participants: conversation.participants,
      createdAt: conversation.createdAt
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
/**
 * Get all conversations of a user
 */
router.get("/:userId", async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.params.userId,
    }).sort({ updatedAt: -1 });

    res.status(200).json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;

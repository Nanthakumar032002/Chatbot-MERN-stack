const express = require("express");
const Conversation = require("../models/Conversation");
const router = express.Router();

/**
 * Create or get conversation
 */

router.post("/", async (req, res) => {
  const { senderId, receiverId } = req.body;
  try {
    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });
    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    res.status(200).json(conversation);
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

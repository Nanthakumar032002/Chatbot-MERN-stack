const express = require("express");
const Message = require("../models/Message");
const Conversation = require("../models/Conversation");
const User = require("../models/User");
const router = express.Router();

router.post("/", async (req, res) => {
  const { conversationId, senderId, text } = req.body;
  try {
    const message = await Message.create({
      conversationId,
      senderId,
      text,
    });
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: text,
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/trash/:messageId", async (req, res) =>{
  try{
    const messageId = req.params.messageId;
    const messageDelete = await Message.findByIdAndDelete(messageId)
    res.status(200).json({message:"Message deleted successfully"});
  }
  catch(err){
    res.status(500).json({error:err.message});
  }
})

router.get("/:conversationId", async (req, res) => {
    try {
      const messages = await Message.find({
        conversationId: req.params.conversationId,
      });
      res.status(200).json(messages);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
  try {
    const currentUserId = req.query.userId;
    console.log(currentUserId);

    const users = await User.find(
      { _id: { $ne: currentUserId } },
      "_id name email"
    );

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;


const Message = require('../models/Message');
const User = require('../models/User');

// Public endpoint: a visitor can send an anonymous message to a user.
exports.sendMessage = async (req, res) => {
  try {
    const { recipientId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) return res.status(400).json({ message: 'Message content is required.' });
    if (content.length > 2000) return res.status(400).json({ message: 'Message cannot exceed 2000 characters.' });

    const recipient = await User.findById(recipientId);
    if (!recipient) return res.status(404).json({ message: 'Recipient not found.' });

    const message = await Message.create({ recipient: recipient._id, content: content.trim() });
    return res.status(201).json({ message: 'Anonymous message sent successfully.', id: message._id });
  } catch (error) {
    return res.status(500).json({ message: 'Could not send message.', error: error.message });
  }
};

// Protected endpoint: only the logged-in recipient can see their inbox.
exports.getInbox = async (req, res) => {
  try {
    const messages = await Message.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .select('-__v');
    return res.status(200).json({ count: messages.length, messages });
  } catch (error) {
    return res.status(500).json({ message: 'Could not load inbox.', error: error.message });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findOneAndDelete({ _id: req.params.messageId, recipient: req.user._id });
    if (!message) return res.status(404).json({ message: 'Message not found.' });
    return res.status(200).json({ message: 'Message deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Could not delete message.', error: error.message });
  }
};

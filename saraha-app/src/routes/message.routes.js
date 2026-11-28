const router = require('express').Router();
const messageController = require('../controllers/message.controller');
const protect = require('../middleware/auth');

router.post('/:recipientId', messageController.sendMessage);
router.get('/inbox/my', protect, messageController.getInbox);
router.delete('/:messageId', protect, messageController.deleteMessage);

module.exports = router;

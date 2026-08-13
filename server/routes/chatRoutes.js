const express = require('express');
const { sendMessage, getHistory, clearHistory } = require('../controllers/chatController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();
router.post('/', optionalAuth, sendMessage);
router.get('/:sessionId', getHistory);
router.delete('/:sessionId', clearHistory);

module.exports = router;

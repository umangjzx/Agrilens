const ChatMessage = require('../models/ChatMessage');
const Farm = require('../models/Farm');
const { generateReply, SUGGESTED_QUESTIONS } = require('../utils/chatEngine');
const { getWeather } = require('../utils/weatherService');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const sendMessage = asyncHandler(async (req, res) => {
  const { message, sessionId, language, farmId } = req.body;
  if (!message || !sessionId) {
    throw new AppError(400, 'message and sessionId are required.');
  }

  let farm = null;
  if (farmId) {
    farm = req.user
      ? await Farm.findOne({ _id: farmId, user: req.user._id })
      : await Farm.findById(farmId);
  }

  let weather = null;
  try {
    weather = await getWeather(farm?.location || 'Coimbatore');
  } catch (e) {
    weather = null;
  }

  await ChatMessage.create({
    user: req.user ? req.user._id : null,
    sessionId, role: 'user', content: message, language: language || 'en',
  });

  const reply = await generateReply(message, { farm, weather, language });

  const saved = await ChatMessage.create({
    user: req.user ? req.user._id : null,
    sessionId, role: 'assistant', content: reply, language: language || 'en',
  });

  res.json({ reply, messageId: saved._id, suggestedQuestions: SUGGESTED_QUESTIONS });
});

const getHistory = asyncHandler(async (req, res) => {
  const { sessionId } = req.params;
  const history = await ChatMessage.find({ sessionId }).sort({ createdAt: 1 });
  res.json({ history });
});

const clearHistory = asyncHandler(async (req, res) => {
  await ChatMessage.deleteMany({ sessionId: req.params.sessionId });
  res.json({ message: 'Conversation cleared.' });
});

module.exports = { sendMessage, getHistory, clearHistory };

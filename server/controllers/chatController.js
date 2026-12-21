const ChatMessage = require('../models/ChatMessage');
const Farm = require('../models/Farm');
const { generateReplyDetailed, SUGGESTED_QUESTIONS } = require('../utils/chatEngine');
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

  const prior = await ChatMessage.find({ sessionId, user: req.user ? req.user._id : null })
    .sort({ createdAt: -1 }).limit(7).lean();
  const history = prior.reverse().slice(0, -1) // drop the message we just saved
    .map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content).slice(0, 600) }));

  const { reply, toolsUsed, mode } = await generateReplyDetailed(message, {
    farm, weather, language, history, userId: req.user ? req.user._id : null,
  });

  const saved = await ChatMessage.create({
    user: req.user ? req.user._id : null,
    sessionId, role: 'assistant', content: reply, language: language || 'en',
  });

  res.json({ reply, messageId: saved._id, toolsUsed, mode, suggestedQuestions: SUGGESTED_QUESTIONS });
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

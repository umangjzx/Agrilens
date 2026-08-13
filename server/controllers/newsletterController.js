const Newsletter = require('../models/Newsletter');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    throw new AppError(400, 'A valid email is required.');
  }
  const existing = await Newsletter.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(200).json({ message: 'You are already subscribed.' });
  }
  await Newsletter.create({ email });
  res.status(201).json({ message: 'Subscribed! Check your inbox for confirmation.' });
});

module.exports = { subscribe };

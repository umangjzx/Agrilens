const ContactMessage = require('../models/ContactMessage');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    throw new AppError(400, 'Name, email, and message are required.');
  }
  const contact = await ContactMessage.create({ name, email, message });
  res.status(201).json({
    message: 'Message sent — our team will reach out within 24 hours.',
    contact,
  });
});

module.exports = { submitContact };

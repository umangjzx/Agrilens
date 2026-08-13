const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'farmName', 'location'];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.json({
    user: { id: user._id, name: user.name, email: user.email, farmName: user.farmName, location: user.location, plan: user.plan },
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');
  const ok = await user.comparePassword(currentPassword);
  if (!ok) throw new AppError(401, 'Current password is incorrect.');
  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password updated successfully.' });
});

module.exports = { updateProfile, changePassword };

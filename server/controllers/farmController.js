const Farm = require('../models/Farm');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const createFarm = asyncHandler(async (req, res) => {
  const farm = await Farm.create({ ...req.body, user: req.user._id });
  res.status(201).json({ farm });
});

const getFarms = asyncHandler(async (req, res) => {
  const farms = await Farm.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ farms });
});

const getFarmById = asyncHandler(async (req, res) => {
  const farm = await Farm.findOne({ _id: req.params.id, user: req.user._id });
  if (!farm) throw new AppError(404, 'Farm not found.');
  res.json({ farm });
});

const updateFarm = asyncHandler(async (req, res) => {
  const farm = await Farm.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!farm) throw new AppError(404, 'Farm not found.');
  res.json({ farm });
});

const deleteFarm = asyncHandler(async (req, res) => {
  const farm = await Farm.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!farm) throw new AppError(404, 'Farm not found.');
  res.json({ message: 'Farm deleted.' });
});

module.exports = { createFarm, getFarms, getFarmById, updateFarm, deleteFarm };

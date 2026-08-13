const ScanResult = require('../models/ScanResult');
const { analyzeImage } = require('../utils/diagnosisEngine');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const createScan = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError(400, 'An image file is required.');
  }
  const result = await analyzeImage(req.file.path);

  const scan = await ScanResult.create({
    user: req.user ? req.user._id : null,
    imagePath: `/uploads/${req.file.filename}`,
    diagnosis: result.diagnosis,
    confidence: result.confidence,
    affectedArea: result.affectedArea,
    treatment: result.treatment,
    cropType: req.body.cropType || 'Unknown',
  });

  res.status(201).json({ scan });
});

const getMyScans = asyncHandler(async (req, res) => {
  const scans = await ScanResult.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ scans });
});

const getScanById = asyncHandler(async (req, res) => {
  const scan = await ScanResult.findById(req.params.id);
  if (!scan) throw new AppError(404, 'Scan not found.');
  res.json({ scan });
});

module.exports = { createScan, getMyScans, getScanById };

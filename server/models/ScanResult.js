const mongoose = require('mongoose');

const scanResultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    imagePath: { type: String, required: true },
    diagnosis: { type: String, required: true },
    confidence: { type: Number, required: true },
    affectedArea: { type: String, required: true },
    treatment: { type: String, required: true },
    cropType: { type: String, default: 'Unknown' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ScanResult', scanResultSchema);

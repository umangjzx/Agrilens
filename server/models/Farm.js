const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    sizeAcres: { type: Number, required: true },
    soilType: {
      type: String,
      enum: ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clay', 'Loamy'],
      default: 'Loamy',
    },
    irrigationType: {
      type: String,
      enum: ['Drip', 'Sprinkler', 'Flood', 'Rain-fed', 'Manual'],
      default: 'Drip',
    },
    primaryCrop: { type: String, required: true, trim: true },
    secondaryCrops: { type: [String], default: [] },
    goals: {
      type: [String],
      enum: ['Increase yield', 'Reduce cost', 'Disease prevention', 'Water conservation', 'Organic farming'],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Farm', farmSchema);

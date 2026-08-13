const mongoose = require('mongoose');

/**
 * Represents a snapshot of dashboard data for a farm (crop health, soil
 * moisture, weather, market price). Seeded/updated by IoT sensors, a weather
 * API integration, or manual entry in a real deployment.
 */
const farmMetricSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    cropHealth: { type: Number, default: 94 },
    soilMoistureWeek: { type: [Number], default: [40, 55, 35, 70, 50, 80, 60] },
    temperatureC: { type: Number, default: 29 },
    humidityPct: { type: Number, default: 64 },
    yieldPredictionPct: { type: Number, default: 18 },
    marketPricePerQuintal: { type: Number, default: 2340 },
    marketPriceChangePct: { type: Number, default: 3.2 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FarmMetric', farmMetricSchema);

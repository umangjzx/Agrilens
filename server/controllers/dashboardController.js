const FarmMetric = require('../models/FarmMetric');
const Farm = require('../models/Farm');
const ScanResult = require('../models/ScanResult');
const Notification = require('../models/Notification');
const { getMarketPrices } = require('../utils/marketData');
const { getWeather } = require('../utils/weatherService');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Aggregates everything the dashboard overview needs into one call so the
 * client doesn't have to fire five separate requests on first paint.
 */
const getOverview = asyncHandler(async (req, res) => {
  let metric = await FarmMetric.findOne({ user: req.user._id }).sort({ createdAt: -1 });
  if (!metric) {
    metric = await FarmMetric.create({ user: req.user._id });
  }

  const farms = await Farm.find({ user: req.user._id });
  const primaryLocation = farms[0]?.location || 'Coimbatore';

  const [recentScans, notifications, weather, market] = await Promise.all([
    ScanResult.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(5),
    Notification.find({ user: req.user._id, read: false }).sort({ createdAt: -1 }).limit(5),
    getWeather(primaryLocation).catch(() => null),
    getMarketPrices(),
  ]);

  res.json({
    metric,
    farms,
    recentScans,
    notifications,
    weather,
    market,
  });
});

module.exports = { getOverview };

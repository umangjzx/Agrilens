const { recommendCrop } = require('../utils/cropRecommendation');
const { scoreSoil } = require('../utils/soilAnalysis');
const { recommendIrrigation } = require('../utils/irrigation');
const { predictYield } = require('../utils/yieldPrediction');
const { getWeather } = require('../utils/weatherService');
const { getMarketPrices } = require('../utils/marketData');
const { getSchemes } = require('../utils/schemesData');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');

function numOrDefault(v, d) {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

const cropRecommendationHandler = asyncHandler(async (req, res) => {
  const { n, p, k, temperature, humidity, ph, rainfall } = req.body;
  const result = recommendCrop({
    n: numOrDefault(n, 0), p: numOrDefault(p, 0), k: numOrDefault(k, 0),
    temperature: numOrDefault(temperature, 25), humidity: numOrDefault(humidity, 60),
    ph: numOrDefault(ph, 6.5), rainfall: numOrDefault(rainfall, 100),
  });
  res.json(result);
});

const soilAnalysisHandler = asyncHandler(async (req, res) => {
  const { n, p, k, ph, moisture, temperature, organicCarbon } = req.body;
  const result = scoreSoil({
    n: numOrDefault(n, 0), p: numOrDefault(p, 0), k: numOrDefault(k, 0),
    ph: numOrDefault(ph, 6.5), moisture: numOrDefault(moisture, 40),
    temperature: numOrDefault(temperature, 25), organicCarbon: numOrDefault(organicCarbon, 0.6),
  });

  if (req.user && result.healthScore < 50) {
    await Notification.create({
      user: req.user._id,
      icon: '🧪',
      title: 'Soil health needs attention',
      message: `Your latest soil analysis scored ${result.healthScore}/100. Review recommendations in Soil Analysis.`,
      type: 'soil',
    });
  }

  res.json(result);
});

const irrigationHandler = asyncHandler(async (req, res) => {
  const { crop, soilMoisture, temperature, humidity, rainfallForecastMm, soilType, farmAreaAcres } = req.body;
  const result = recommendIrrigation({
    crop, soilType: soilType || 'Loamy',
    soilMoisture: numOrDefault(soilMoisture, 40), temperature: numOrDefault(temperature, 28),
    humidity: numOrDefault(humidity, 60), rainfallForecastMm: numOrDefault(rainfallForecastMm, 0),
    farmAreaAcres: numOrDefault(farmAreaAcres, 1),
  });
  res.json(result);
});

const yieldPredictionHandler = asyncHandler(async (req, res) => {
  const { crop, farmSizeAcres, soilQuality, rainfallMm, temperature, fertilizerUsageKgPerAcre, irrigationType, historicalYieldTonsPerAcre } = req.body;
  const result = predictYield({
    crop, soilQuality: soilQuality || 'Average', irrigationType: irrigationType || 'Drip',
    farmSizeAcres: numOrDefault(farmSizeAcres, 1), rainfallMm: numOrDefault(rainfallMm, 100),
    temperature: numOrDefault(temperature, 25), fertilizerUsageKgPerAcre: numOrDefault(fertilizerUsageKgPerAcre, 100),
    historicalYieldTonsPerAcre: req.body.historicalYieldTonsPerAcre ? Number(historicalYieldTonsPerAcre) : null,
  });
  res.json(result);
});

const weatherHandler = asyncHandler(async (req, res) => {
  const city = req.query.city || 'Coimbatore';
  const result = await getWeather(city);
  res.json(result);
});

const marketHandler = asyncHandler(async (req, res) => {
  res.json(await getMarketPrices());
});

const schemesHandler = asyncHandler(async (req, res) => {
  res.json(getSchemes({ search: req.query.search, category: req.query.category }));
});

module.exports = {
  cropRecommendationHandler,
  soilAnalysisHandler,
  irrigationHandler,
  yieldPredictionHandler,
  weatherHandler,
  marketHandler,
  schemesHandler,
};

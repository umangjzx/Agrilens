/**
 * Rule-based yield prediction using a weighted-factor model.
 * Swap for a trained regression model later without changing the API shape.
 */
const BASE_YIELD_TONS_PER_ACRE = {
  Rice: 2.8, Wheat: 2.2, Maize: 2.6, Cotton: 0.8, Sugarcane: 35, 'Chickpea (Gram)': 1.1, Tomato: 12,
};

function predictYield({ crop, farmSizeAcres, soilQuality, rainfallMm, temperature, fertilizerUsageKgPerAcre, irrigationType, historicalYieldTonsPerAcre }) {
  const base = BASE_YIELD_TONS_PER_ACRE[crop] || 2.5;

  const soilFactor = { Poor: 0.75, Average: 0.95, Good: 1.1, Excellent: 1.25 }[soilQuality] || 1;
  const rainfallFactor = rainfallMm < 50 ? 0.85 : rainfallMm > 250 ? 0.95 : 1.05;
  const tempFactor = temperature >= 18 && temperature <= 30 ? 1.05 : 0.9;
  const fertilizerFactor = Math.min(1.2, 0.8 + fertilizerUsageKgPerAcre / 250);
  const irrigationFactor = { Drip: 1.15, Sprinkler: 1.08, Flood: 1, 'Rain-fed': 0.85, Manual: 0.9 }[irrigationType] || 1;

  let perAcre = base * soilFactor * rainfallFactor * tempFactor * fertilizerFactor * irrigationFactor;

  if (historicalYieldTonsPerAcre) {
    perAcre = perAcre * 0.6 + historicalYieldTonsPerAcre * 0.4; // blend with farmer's own history
  }

  const totalYield = perAcre * farmSizeAcres;
  const confidence = Math.min(97, 78 + soilFactor * 5 + (historicalYieldTonsPerAcre ? 8 : 0));

  const marketPricePerTon = { Rice: 21000, Wheat: 22500, Maize: 18000, Cotton: 62000, Sugarcane: 3200, 'Chickpea (Gram)': 55000, Tomato: 15000 }[crop] || 20000;
  const expectedRevenue = Math.round(totalYield * marketPricePerTon);

  const factors = [
    { factor: 'Soil Quality', impact: soilFactor >= 1 ? 'Positive' : 'Negative' },
    { factor: 'Rainfall', impact: rainfallFactor >= 1 ? 'Positive' : 'Negative' },
    { factor: 'Temperature', impact: tempFactor >= 1 ? 'Positive' : 'Negative' },
    { factor: 'Fertilizer Usage', impact: fertilizerFactor >= 1 ? 'Positive' : 'Negative' },
    { factor: 'Irrigation Method', impact: irrigationFactor >= 1 ? 'Positive' : 'Negative' },
  ];

  return {
    predictedYieldTons: Math.round(totalYield * 100) / 100,
    yieldPerAcreTons: Math.round(perAcre * 100) / 100,
    confidence: Math.round(confidence * 10) / 10,
    expectedRevenueINR: expectedRevenue,
    factorsAffectingYield: factors,
  };
}

module.exports = { predictYield };

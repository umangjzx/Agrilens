/**
 * Rule-based soil health scoring. Real deployments would calibrate these
 * thresholds against regional agronomy data or a lab-grade model.
 */
function scoreSoil({ n, p, k, ph, moisture, temperature, organicCarbon }) {
  const nScore = clampScore(n, 40, 140);
  const pScore = clampScore(p, 20, 70);
  const kScore = clampScore(k, 20, 70);
  const phScore = 100 - Math.min(100, Math.abs(ph - 6.5) * 40);
  const moistureScore = clampScore(moisture, 30, 70);
  const carbonScore = clampScore(organicCarbon, 0.5, 1.5);

  const healthScore = Math.round(
    (nScore + pScore + kScore + phScore + moistureScore + carbonScore) / 6
  );

  const deficiencies = [];
  if (n < 40) deficiencies.push('Nitrogen (N) is low — leaves may yellow and growth will slow.');
  if (p < 20) deficiencies.push('Phosphorus (P) is low — root development and flowering may suffer.');
  if (k < 20) deficiencies.push('Potassium (K) is low — plants may be more disease-prone.');
  if (ph < 5.5) deficiencies.push('Soil is too acidic — consider agricultural lime.');
  if (ph > 8) deficiencies.push('Soil is too alkaline — consider gypsum or organic matter.');
  if (moisture < 30) deficiencies.push('Soil moisture is low — irrigation is recommended soon.');
  if (organicCarbon < 0.5) deficiencies.push('Organic carbon is low — add compost or green manure.');

  const recommendations = [];
  if (n < 40) recommendations.push('Apply urea or a nitrogen-rich fertilizer in split doses.');
  if (p < 20) recommendations.push('Apply single super phosphate (SSP) or DAP.');
  if (k < 20) recommendations.push('Apply muriate of potash (MOP).');
  if (deficiencies.length === 0) recommendations.push('Soil is in good condition — maintain current practices.');

  const irrigationRecommendation =
    moisture < 30
      ? 'Irrigate within the next 24 hours.'
      : moisture < 50
      ? 'Irrigate within 2–3 days.'
      : 'No immediate irrigation needed.';

  return {
    healthScore: Math.max(0, Math.min(100, healthScore)),
    nutrientLevels: { nitrogen: n, phosphorus: p, potassium: k, ph, moisture, temperature, organicCarbon },
    deficiencies,
    recommendations,
    fertilizerSuggestion: deficiencies.length ? recommendations.join(' ') : 'No additional fertilizer needed this cycle.',
    irrigationRecommendation,
  };
}

function clampScore(value, min, max) {
  if (value <= min) return Math.max(0, (value / min) * 60);
  if (value >= max) return 100;
  return 60 + ((value - min) / (max - min)) * 40;
}

module.exports = { scoreSoil };

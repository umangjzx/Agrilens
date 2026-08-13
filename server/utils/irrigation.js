/**
 * Rule-based smart irrigation recommendation.
 */
const CROP_WATER_NEED_MM_PER_DAY = {
  Rice: 8, Wheat: 5, Maize: 5.5, Cotton: 6, Sugarcane: 7, 'Chickpea (Gram)': 3.5, Tomato: 5,
};

function recommendIrrigation({ crop, soilMoisture, temperature, humidity, rainfallForecastMm, soilType, farmAreaAcres }) {
  const baseNeed = CROP_WATER_NEED_MM_PER_DAY[crop] || 5;

  const soilFactor = { Sandy: 1.3, Loamy: 1, Clay: 0.8, Black: 0.9, Red: 1.1, Alluvial: 1, Laterite: 1.2 }[soilType] || 1;
  const tempFactor = temperature > 32 ? 1.25 : temperature > 27 ? 1.1 : 1;
  const humidityFactor = humidity < 40 ? 1.15 : humidity > 75 ? 0.9 : 1;

  const adjustedNeedMm = baseNeed * soilFactor * tempFactor * humidityFactor;
  const rainfallCovered = Math.min(adjustedNeedMm, rainfallForecastMm);
  const netNeedMm = Math.max(0, adjustedNeedMm - rainfallCovered);

  const required = soilMoisture < 55 && netNeedMm > 0.5;

  // 1 mm over 1 acre ≈ 4,046.86 litres
  const litres = Math.round(netNeedMm * 4046.86 * farmAreaAcres);
  const durationMinutes = Math.round((litres / (farmAreaAcres * 900)) * 60); // assumes ~900L/hr/acre drip output

  let reason;
  if (!required) {
    reason = rainfallForecastMm > adjustedNeedMm
      ? 'Expected rainfall should cover crop water needs — irrigation can be skipped.'
      : 'Soil moisture is already at a healthy level.';
  } else {
    reason = `Rainfall probability is low relative to crop demand and soil moisture (${soilMoisture}%) is below the recommended level.`;
  }

  return {
    irrigationRequired: required,
    recommendedWaterLitres: required ? litres : 0,
    recommendedDurationMinutes: required ? Math.max(10, durationMinutes) : 0,
    bestTime: '6:00 AM',
    reason,
  };
}

module.exports = { recommendIrrigation };

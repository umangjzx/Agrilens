const { recommendCrop } = require('../utils/cropRecommendation');
const { scoreSoil } = require('../utils/soilAnalysis');
const { recommendIrrigation } = require('../utils/irrigation');
const { predictYield } = require('../utils/yieldPrediction');

describe('recommendCrop', () => {
  it('recommends Rice for classic rice-growing conditions', () => {
    const result = recommendCrop({ n: 100, p: 45, k: 40, temperature: 26, humidity: 80, ph: 6.2, rainfall: 220 });
    expect(result.recommendedCrop).toBe('Rice');
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.alternativeCrops).toHaveLength(3);
    expect(result.alternativeCrops).not.toContain('Rice');
  });

  it('recommends Chickpea for low-nitrogen, low-rainfall conditions', () => {
    const result = recommendCrop({ n: 20, p: 40, k: 20, temperature: 20, humidity: 50, ph: 7, rainfall: 50 });
    expect(result.recommendedCrop).toBe('Chickpea (Gram)');
  });
});

describe('scoreSoil', () => {
  it('flags nitrogen, phosphorus, and moisture deficiencies for poor soil', () => {
    const result = scoreSoil({ n: 20, p: 10, k: 15, ph: 6.5, moisture: 15, temperature: 25, organicCarbon: 0.3 });
    expect(result.healthScore).toBeLessThan(50);
    expect(result.deficiencies.length).toBeGreaterThan(0);
    expect(result.irrigationRecommendation).toBe('Irrigate within the next 24 hours.');
  });

  it('reports no deficiencies for soil at or above every healthy threshold', () => {
    const result = scoreSoil({ n: 140, p: 70, k: 70, ph: 6.5, moisture: 70, temperature: 25, organicCarbon: 1.5 });
    expect(result.deficiencies).toHaveLength(0);
    expect(result.healthScore).toBeGreaterThanOrEqual(95);
  });
});

describe('recommendIrrigation', () => {
  it('requires irrigation when soil is dry and no rain is forecast', () => {
    const result = recommendIrrigation({ crop: 'Rice', soilMoisture: 30, temperature: 35, humidity: 40, rainfallForecastMm: 0, soilType: 'Sandy', farmAreaAcres: 2 });
    expect(result.irrigationRequired).toBe(true);
    expect(result.recommendedWaterLitres).toBeGreaterThan(0);
  });

  it('skips irrigation when soil moisture is already healthy', () => {
    const result = recommendIrrigation({ crop: 'Rice', soilMoisture: 70, temperature: 25, humidity: 60, rainfallForecastMm: 0, soilType: 'Loamy', farmAreaAcres: 2 });
    expect(result.irrigationRequired).toBe(false);
    expect(result.recommendedWaterLitres).toBe(0);
  });
});

describe('predictYield', () => {
  it('predicts a higher yield for better soil quality', () => {
    const base = { crop: 'Wheat', farmSizeAcres: 5, rainfallMm: 90, temperature: 22, fertilizerUsageKgPerAcre: 120, irrigationType: 'Drip' };
    const poor = predictYield({ ...base, soilQuality: 'Poor' });
    const excellent = predictYield({ ...base, soilQuality: 'Excellent' });
    expect(excellent.predictedYieldTons).toBeGreaterThan(poor.predictedYieldTons);
  });

  it('blends in historical yield when provided', () => {
    const withoutHistory = predictYield({ crop: 'Rice', farmSizeAcres: 1, soilQuality: 'Average', rainfallMm: 200, temperature: 26, fertilizerUsageKgPerAcre: 100, irrigationType: 'Drip', historicalYieldTonsPerAcre: null });
    const withHistory = predictYield({ crop: 'Rice', farmSizeAcres: 1, soilQuality: 'Average', rainfallMm: 200, temperature: 26, fertilizerUsageKgPerAcre: 100, irrigationType: 'Drip', historicalYieldTonsPerAcre: 10 });
    expect(withHistory.yieldPerAcreTons).not.toBe(withoutHistory.yieldPerAcreTons);
    expect(withHistory.confidence).toBeGreaterThan(withoutHistory.confidence);
  });
});

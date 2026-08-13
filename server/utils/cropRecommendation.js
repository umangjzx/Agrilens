/**
 * Rule-based crop recommendation engine.
 *
 * This mirrors the structure of the classic "Crop Recommendation" ML
 * dataset (N, P, K, temperature, humidity, ph, rainfall) so this module can
 * be swapped for a real trained classifier later — see README for the
 * suggested integration point (a Python/FastAPI microservice returning the
 * same response shape).
 */
const CROP_PROFILES = [
  { crop: 'Rice', n: [80, 120], p: [35, 60], k: [35, 45], temp: [20, 32], humidity: [70, 90], ph: [5.5, 7], rainfall: [180, 300], season: 'Kharif (Jun–Nov)', water: 'High', duration: '120–150 days', fertilizer: 'Urea + DAP split application' },
  { crop: 'Wheat', n: [60, 100], p: [30, 50], k: [25, 40], temp: [10, 25], humidity: [50, 70], ph: [6, 7.5], rainfall: [75, 100], season: 'Rabi (Nov–Apr)', water: 'Medium', duration: '110–130 days', fertilizer: 'NPK 120:60:40 kg/ha' },
  { crop: 'Maize', n: [70, 110], p: [30, 55], k: [25, 40], temp: [18, 32], humidity: [55, 75], ph: [5.5, 7], rainfall: [60, 110], season: 'Kharif / Rabi', water: 'Medium', duration: '90–110 days', fertilizer: 'NPK 120:60:40 kg/ha' },
  { crop: 'Cotton', n: [40, 80], p: [20, 40], k: [20, 40], temp: [21, 35], humidity: [50, 70], ph: [6, 8], rainfall: [60, 100], season: 'Kharif (Apr–Oct)', water: 'Medium', duration: '160–180 days', fertilizer: 'NPK 100:50:50 kg/ha' },
  { crop: 'Sugarcane', n: [100, 150], p: [40, 60], k: [40, 60], temp: [21, 35], humidity: [65, 85], ph: [6, 7.5], rainfall: [150, 250], season: 'Year-round', water: 'Very High', duration: '10–12 months', fertilizer: 'NPK 250:115:115 kg/ha' },
  { crop: 'Chickpea (Gram)', n: [15, 40], p: [30, 60], k: [15, 30], temp: [15, 27], humidity: [40, 60], ph: [6, 8], rainfall: [40, 65], season: 'Rabi (Oct–Mar)', water: 'Low', duration: '90–100 days', fertilizer: 'Low N, Rhizobium inoculation' },
  { crop: 'Tomato', n: [50, 90], p: [40, 70], k: [40, 70], temp: [18, 29], humidity: [50, 70], ph: [6, 6.8], rainfall: [40, 70], season: 'Year-round (protected)', water: 'Medium', duration: '90–120 days', fertilizer: 'NPK 100:50:50 kg/ha + Calcium' },
];

function inRange(value, [min, max]) {
  if (value < min) return 1 - Math.min(1, (min - value) / min);
  if (value > max) return 1 - Math.min(1, (value - max) / max);
  return 1;
}

function recommendCrop(input) {
  const { n, p, k, temperature, humidity, ph, rainfall } = input;

  const scored = CROP_PROFILES.map((profile) => {
    const scores = [
      inRange(n, profile.n),
      inRange(p, profile.p),
      inRange(k, profile.k),
      inRange(temperature, profile.temp),
      inRange(humidity, profile.humidity),
      inRange(ph, profile.ph),
      inRange(rainfall, profile.rainfall),
    ];
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    return { profile, score: avg };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  const alternatives = scored.slice(1, 4).map((s) => s.profile.crop);

  return {
    recommendedCrop: best.profile.crop,
    confidence: Math.round(best.score * 1000) / 10, // e.g. 87.4
    expectedYield: `${(2.5 + best.score * 3).toFixed(1)} tons/acre`,
    suitableSeason: best.profile.season,
    waterRequirement: best.profile.water,
    estimatedDuration: best.profile.duration,
    recommendedFertilizer: best.profile.fertilizer,
    alternativeCrops: alternatives,
  };
}

module.exports = { recommendCrop, CROP_PROFILES };

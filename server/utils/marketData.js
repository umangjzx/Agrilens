const MarketPriceHistory = require('../models/MarketPriceHistory');

/**
 * If MARKET_API_KEY is set, calls data.gov.in's Agmarknet "Current Daily
 * Price of Various Commodities from Various Markets (Mandi)" resource for
 * real prices. That resource only exposes the current day's postings (no
 * historical trend), so each day's real price is snapshotted into
 * MarketPriceHistory and trend7d/trend30d are built from accumulated real
 * snapshots over time — they start mostly flat and fill in as days pass.
 * Otherwise returns clearly-labelled realistic demo data.
 *
 * Sugarcane is excluded (replaced with Potato): it's sold direct to mills,
 * not through APMC mandis, so it has no records in this dataset.
 */
const RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const CROPS = ['Rice', 'Wheat', 'Tomato', 'Onion', 'Cotton', 'Maize', 'Potato'];

function seedRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function todayIST() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

async function fetchRealPrice(crop) {
  const apiKey = process.env.MARKET_API_KEY;
  const url = `https://api.data.gov.in/resource/${RESOURCE_ID}?api-key=${apiKey}&format=json&limit=100&filters%5Bcommodity%5D=${encodeURIComponent(crop)}`;
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(`Agmarknet lookup failed for ${crop}`);

  const prices = (data.records || [])
    .map((r) => Number(r.modal_price))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (prices.length === 0) throw new Error(`No live price records for ${crop}`);

  return Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
}

async function recordAndGetTrend(crop, currentPrice) {
  await MarketPriceHistory.findOneAndUpdate(
    { crop, date: todayIST() },
    { $setOnInsert: { price: currentPrice } },
    { upsert: true }
  );

  const rows = await MarketPriceHistory.find({ crop }).sort({ date: -1 }).limit(30).lean();
  const history = rows.reverse().map((r) => r.price);
  const trend30d = history.length >= 30 ? history : [...Array(30 - history.length).fill(history[0] ?? currentPrice), ...history];
  const trend7d = trend30d.slice(-7);
  return { trend7d, trend30d };
}

async function getRealMarketPrices() {
  const prices = await Promise.all(
    CROPS.map(async (crop) => {
      const currentPrice = await fetchRealPrice(crop);
      const { trend7d, trend30d } = await recordAndGetTrend(crop, currentPrice);
      const previous = trend30d[trend30d.length - 2] ?? currentPrice;
      const changePct = previous ? Math.round(((currentPrice - previous) / previous) * 10000) / 100 : 0;
      return {
        crop,
        currentPrice,
        unit: 'per quintal',
        changePct,
        trend7d,
        trend30d,
        bestTimeToSell: changePct > 1.5 ? 'Now — prices are trending up' : changePct < -1.5 ? 'Hold — prices are trending down' : 'Stable — sell as needed',
      };
    })
  );
  return { demoMode: false, prices };
}

function getDemoMarketPrices() {
  const basePrices = { Rice: 2340, Wheat: 2260, Tomato: 1800, Onion: 1450, Cotton: 6800, Maize: 1980, Potato: 1200 };
  const daySeed = Math.floor(Date.now() / (1000 * 60 * 60 * 24));

  return {
    demoMode: true,
    prices: CROPS.map((crop, idx) => {
      const changePct = Math.round((seedRandom(daySeed + idx) - 0.4) * 800) / 100;
      const trend7d = Array.from({ length: 7 }).map((_, i) =>
        Math.round(basePrices[crop] * (1 + (seedRandom(daySeed - i + idx) - 0.5) * 0.06))
      );
      const trend30d = Array.from({ length: 30 }).map((_, i) =>
        Math.round(basePrices[crop] * (1 + (seedRandom(daySeed - i + idx * 3) - 0.5) * 0.1))
      );
      return {
        crop,
        currentPrice: basePrices[crop],
        unit: 'per quintal',
        changePct,
        trend7d,
        trend30d,
        bestTimeToSell: changePct > 1.5 ? 'Now — prices are trending up' : changePct < -1.5 ? 'Hold — prices are trending down' : 'Stable — sell as needed',
      };
    }),
  };
}

async function getMarketPrices() {
  if (!process.env.MARKET_API_KEY) return getDemoMarketPrices();

  try {
    return await getRealMarketPrices();
  } catch (err) {
    console.warn('[market] Real API call failed, falling back to demo data:', err.message);
    return getDemoMarketPrices();
  }
}

module.exports = { getMarketPrices };

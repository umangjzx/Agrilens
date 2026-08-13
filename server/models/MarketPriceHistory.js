const mongoose = require('mongoose');

/**
 * One row per crop per calendar day (IST), storing the real Agmarknet modal
 * price snapshot taken the first time that crop is requested that day.
 * data.gov.in's mandi-price resource only exposes the current day's
 * postings, not historical trend data, so this is how trend7d/trend30d in
 * marketData.js get built from real prices over time instead of being
 * synthesized.
 */
const marketPriceHistorySchema = new mongoose.Schema({
  crop: { type: String, required: true },
  date: { type: String, required: true }, // YYYY-MM-DD (IST)
  price: { type: Number, required: true },
});

marketPriceHistorySchema.index({ crop: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('MarketPriceHistory', marketPriceHistorySchema);

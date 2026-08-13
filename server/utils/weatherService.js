/**
 * Weather service.
 * - If WEATHER_API_KEY is set, calls OpenWeatherMap's standard free-tier
 *   endpoints (Current Weather + 5 Day / 3 Hour Forecast) for real data.
 *   Deliberately NOT using the One Call API (2.5 was sunset; 3.0 needs a
 *   separate paid subscription) so a normal free API key just works.
 * - Otherwise returns clearly-labelled realistic demo data so the feature
 *   never shows a broken or empty page.
 */
async function getWeather(city = 'Coimbatore') {
  const apiKey = process.env.WEATHER_API_KEY;

  if (apiKey) {
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`),
      ]);
      const current = await currentRes.json();
      const forecastData = await forecastRes.json();

      if (!currentRes.ok) throw new Error(current.message || 'Current weather lookup failed');
      if (!forecastRes.ok) throw new Error(forecastData.message || 'Forecast lookup failed');

      const forecast = buildDailyForecast(forecastData.list);

      return {
        demoMode: false,
        current: {
          temperature: Math.round(current.main.temp),
          humidity: current.main.humidity,
          windKph: Math.round(current.wind.speed * 3.6),
          condition: current.weather[0].main,
          uvIndex: null, // not available on the free Current Weather endpoint
        },
        forecast,
        alerts: buildAlerts(forecastData.list),
      };
    } catch (err) {
      console.warn('[weather] Real API call failed, falling back to demo data:', err.message);
    }
  }

  return buildDemoWeather();
}

/**
 * Collapses OpenWeatherMap's 3-hour-interval forecast list (5 days) into
 * one entry per calendar day: min/max temp, the midday condition, and the
 * highest rain probability seen that day.
 */
function buildDailyForecast(list = []) {
  const byDate = new Map();
  for (const entry of list) {
    const date = entry.dt_txt.slice(0, 10);
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date).push(entry);
  }

  return [...byDate.entries()].slice(0, 7).map(([date, entries]) => {
    const temps = entries.map((e) => e.main.temp);
    const midday = entries.find((e) => e.dt_txt.includes('12:00:00')) || entries[Math.floor(entries.length / 2)];
    return {
      date,
      tempMax: Math.round(Math.max(...temps)),
      tempMin: Math.round(Math.min(...temps)),
      condition: midday.weather[0].main,
      rainfallProbability: Math.round(Math.max(...entries.map((e) => e.pop || 0)) * 100),
    };
  });
}

/**
 * Builds actionable alerts from the next ~24 hours (first 8 three-hour
 * entries) of forecast data.
 */
function buildAlerts(list = []) {
  const alerts = [];
  const next24h = list.slice(0, 8);
  if (!next24h.length) return alerts;

  const maxPop = Math.max(...next24h.map((e) => e.pop || 0));
  const maxTemp = Math.max(...next24h.map((e) => e.main.temp_max));
  const maxWind = Math.max(...next24h.map((e) => e.wind.speed));
  const minHumidity = Math.min(...next24h.map((e) => e.main.humidity));

  if (maxPop > 0.6) alerts.push({ type: 'rainfall', message: 'Heavy rainfall expected. Consider postponing fertilizer application.' });
  if (maxTemp > 38) alerts.push({ type: 'temperature', message: 'High temperature expected. Irrigate early morning to reduce evaporation loss.' });
  if (maxWind > 10) alerts.push({ type: 'wind', message: 'Strong winds expected. Secure young plants and greenhouse structures.' });
  if (minHumidity < 30) alerts.push({ type: 'humidity', message: 'Low humidity expected. Monitor crops for water stress.' });
  return alerts;
}

function buildDemoWeather() {
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'];
  const today = new Date();
  const forecast = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return {
      date: date.toISOString().slice(0, 10),
      tempMax: 28 + Math.round(Math.sin(i) * 3),
      tempMin: 20 + Math.round(Math.cos(i) * 2),
      condition: conditions[i % conditions.length],
      rainfallProbability: Math.round(20 + Math.abs(Math.sin(i)) * 50),
    };
  });

  return {
    demoMode: true,
    current: { temperature: 29, humidity: 64, windKph: 12, condition: 'Sunny', uvIndex: 6 },
    forecast,
    alerts: [
      { type: 'rainfall', message: 'Heavy rainfall expected tomorrow. Consider postponing fertilizer application.' },
    ],
  };
}

module.exports = { getWeather };

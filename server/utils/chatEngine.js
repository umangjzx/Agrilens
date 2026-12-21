/**
 * Context-aware farming assistant.
 *
 * Rule/keyword-based by default so the feature works with zero external
 * dependencies. If OPENROUTER_API_KEY or ANTHROPIC_API_KEY is set,
 * `generateReply` calls out to a real LLM instead (OpenRouter takes
 * priority if both are set), grounded on the same farm/weather `context`,
 * and falls back to the rule-based engine on any failure so the feature
 * never breaks.
 */

const { getLlmConfig } = require('./llmClient');
const { runFarmAgent } = require('./farmAgent');

// A tiny translation table for the assistant's own stock phrases.
// Real multilingual support should come from a translation API or an LLM
// prompted in the target language — this demonstrates the selector working.
const INTRO = {
  en: "Here's what I found",
  hi: 'यहाँ मुझे जो मिला है',
  ta: 'நான் கண்டறிந்தது இதோ',
  te: 'నేను కనుగొన్నది ఇక్కడ ఉంది',
  kn: 'ನಾನು ಕಂಡುಕೊಂಡಿದ್ದು ಇಲ್ಲಿದೆ',
  ml: 'ഞാൻ കണ്ടെത്തിയത് ഇതാ',
};

/**
 * Returns { reply, toolsUsed, mode }. Order of preference:
 *  1. Tool-calling agent (LLM_PROVIDER: ollama/groq/gemini/openrouter, or LLM_BASE_URL)
 *  2. Plain LLM reply (OPENROUTER_API_KEY / ANTHROPIC_API_KEY)
 *  3. Rule-based engine (always available, no network)
 */
async function generateReplyDetailed(message, context = {}) {
  if (getLlmConfig()) {
    try {
      const { reply, toolsUsed } = await runFarmAgent(message, context);
      return { reply, toolsUsed, mode: 'agent' };
    } catch (err) {
      console.warn('[chat] Agent failed, falling back:', err.message);
    }
  }
  const reply = await generateReply(message, context);
  return { reply, toolsUsed: [], mode: 'classic' };
}

async function generateReply(message, context = {}) {
  if (process.env.OPENROUTER_API_KEY) {
    try {
      return await generateOpenRouterReply(message, context);
    } catch (err) {
      console.warn('[chat] OpenRouter call failed, falling back:', err.message);
    }
  }
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      return await generateAnthropicReply(message, context);
    } catch (err) {
      console.warn('[chat] Anthropic call failed, falling back:', err.message);
    }
  }
  return generateRuleBasedReply(message, context);
}

async function generateAnthropicReply(message, context) {
  const system = buildSystemPrompt(context);
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-5',
      max_tokens: 300,
      system,
      messages: [{ role: 'user', content: message }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || 'Anthropic API error');
  const text = data.content?.find((block) => block.type === 'text')?.text;
  if (!text) throw new Error('Empty response from Anthropic API');
  return text;
}

async function generateOpenRouterReply(message, context) {
  const system = buildSystemPrompt(context);
  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini';
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 300,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: message },
      ],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || 'OpenRouter API error');
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty response from OpenRouter API');
  return text;
}

function buildSystemPrompt(context) {
  const lines = [
    'You are the AgriLens assistant, a helpful farming advisor for Indian farmers.',
    'Answer concisely (2-4 sentences) and practically. Point users to the relevant',
    'dashboard tab (Disease Detection, Soil Analysis, Irrigation, Yield Prediction,',
    'Market, Schemes) when a precise computed answer lives there.',
  ];
  if (context.farm) {
    lines.push(`The user's farm: "${context.farm.name}" in ${context.farm.location}, growing ${context.farm.primaryCrop} on ${context.farm.sizeAcres} acres (${context.farm.soilType} soil, ${context.farm.irrigationType} irrigation).`);
  }
  if (context.weather) {
    lines.push(`Current weather: ${context.weather.current.temperature}°C, ${context.weather.current.condition}, ${context.weather.current.humidity}% humidity.`);
  }
  return lines.join(' ');
}

function generateRuleBasedReply(message, context = {}) {
  const m = message.toLowerCase();
  const lang = context.language && INTRO[context.language] ? context.language : 'en';
  const cropNote = context.farm ? ` for your ${context.farm.primaryCrop} crop at ${context.farm.name}` : '';

  let reply;
  if (m.includes('disease') || m.includes('blight') || m.includes('yellow') || m.includes('spot')) {
    reply = `Yellowing or spots often point to a nutrient deficiency or early fungal infection${cropNote}. Upload a photo in Disease Detection for a precise diagnosis, and in the meantime avoid overhead watering to limit fungal spread.`;
  } else if (m.includes('weather') || m.includes('rain') || m.includes('forecast')) {
    reply = context.weather
      ? `Current conditions: ${context.weather.current.temperature}°C, ${context.weather.current.condition}, ${context.weather.current.humidity}% humidity. ${context.weather.alerts?.[0]?.message || 'No major alerts right now.'}`
      : 'I can pull live weather once a farm location is set — check the Weather tab for your forecast.';
  } else if (m.includes('irrigat') || m.includes('water')) {
    reply = `For most crops, water early morning to reduce evaporation loss. Check the Irrigation tab${cropNote} for a precise recommendation based on your soil moisture and today's forecast.`;
  } else if (m.includes('price') || m.includes('market') || m.includes('sell')) {
    reply = 'Prices fluctuate weekly — check the Market tab for the 7-day and 30-day trend before deciding when to sell.';
  } else if (m.includes('fertiliz') || m.includes('nutrient') || m.includes('npk')) {
    reply = `Run a Soil Analysis first — it will tell you exactly which of N, P, or K is low${cropNote} so you don't over-fertilize.`;
  } else if (m.includes('yield') || m.includes('harvest') || m.includes('production')) {
    reply = 'Head to Yield Prediction — enter your farm size, soil quality, and inputs to get an estimated harvest and revenue.';
  } else if (m.includes('scheme') || m.includes('subsidy') || m.includes('government')) {
    reply = 'Check the Government Schemes tab — PM-KISAN, PMFBY crop insurance, and irrigation subsidies are all listed with eligibility details.';
  } else if (m.includes('hello') || m.includes('hi') || m.includes('hey')) {
    reply = `Hello! I'm your AgriLens assistant${cropNote}. Ask me about disease, weather, irrigation, fertilizer, market prices, or yield.`;
  } else {
    reply = `${INTRO[lang]}: for specific guidance${cropNote}, try Disease Detection, Soil Analysis, or Irrigation — or ask me directly about a symptom you're seeing.`;
  }

  return reply;
}

const SUGGESTED_QUESTIONS = [
  'My tomato leaves are turning yellow. What should I do?',
  "What's the weather forecast for this week?",
  'Should I irrigate today?',
  'What fertilizer does my soil need?',
  'When is the best time to sell my crop?',
];

module.exports = { generateReply, generateReplyDetailed, SUGGESTED_QUESTIONS };

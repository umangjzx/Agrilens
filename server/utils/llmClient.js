/**
 * OpenAI-compatible chat client with free / local provider presets.
 *   LLM_PROVIDER = ollama | groq | gemini | openrouter   (optional)
 *   LLM_API_KEY, LLM_MODEL, LLM_BASE_URL                  (optional overrides)
 * Ollama runs on your own machine (no key, no data leaves it). Groq, Gemini and
 * OpenRouter all have free tiers.
 */
const PRESETS = {
  ollama: { baseUrl: 'http://localhost:11434/v1', model: 'llama3.2' },
  groq: { baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' },
  gemini: { baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.0-flash' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', model: 'meta-llama/llama-3.3-70b-instruct:free' },
};

function getLlmConfig(env = process.env) {
  const provider = (env.LLM_PROVIDER || '').trim().toLowerCase();
  const preset = PRESETS[provider] || {};
  const baseUrl = (env.LLM_BASE_URL || preset.baseUrl || '').replace(/\/+$/, '');
  const model = env.LLM_MODEL || preset.model || '';
  const apiKey = env.LLM_API_KEY || '';
  if (!baseUrl || !model) return null;
  const local = /localhost|127\.0\.0\.1/.test(baseUrl);
  if (!apiKey && !local) return null; // hosted providers need a key
  return { baseUrl, model, apiKey, local };
}

async function chat(config, messages, tools, { timeoutMs = 45000 } = {}) {
  const res = await fetch(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(config.apiKey ? { authorization: `Bearer ${config.apiKey}` } : {}),
    },
    body: JSON.stringify({ model: config.model, messages, tools, temperature: 0.2, max_tokens: 500 }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `LLM HTTP ${res.status}`);
  const msg = data.choices?.[0]?.message;
  if (!msg) throw new Error('Empty LLM response');
  return msg;
}

module.exports = { getLlmConfig, chat, PRESETS };

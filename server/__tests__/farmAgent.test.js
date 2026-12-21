const { runFarmAgent, buildTools } = require('../utils/farmAgent');
const { getLlmConfig } = require('../utils/llmClient');

const config = { baseUrl: 'http://x', model: 'm', apiKey: '' };
const farm = { name: 'Green Acre', location: 'Coimbatore', primaryCrop: 'Rice', sizeAcres: 2, soilType: 'Loamy', irrigationType: 'Drip' };
const call = (name, args = {}, id = 'c1') => ({ id, function: { name, arguments: JSON.stringify(args) } });

describe('llm config', () => {
  it('returns null without a provider or without a key for hosted providers', () => {
    expect(getLlmConfig({})).toBeNull();
    expect(getLlmConfig({ LLM_PROVIDER: 'groq' })).toBeNull();
  });
  it('accepts keyed hosted providers and keyless local ollama', () => {
    expect(getLlmConfig({ LLM_PROVIDER: 'groq', LLM_API_KEY: 'k' }).baseUrl).toMatch(/groq/);
    expect(getLlmConfig({ LLM_PROVIDER: 'ollama' }).local).toBe(true);
  });
});

describe('farm agent', () => {
  it('runs a tool, feeds the real result back, and returns the final answer', async () => {
    const seen = [];
    const chatFn = async (cfg, messages) => {
      seen.push(messages.length);
      if (seen.length === 1) return { content: '', tool_calls: [call('irrigation_advice', { soilMoisture: 20 })] };
      const toolMsg = messages.find((m) => m.role === 'tool');
      expect(JSON.parse(toolMsg.content)).toHaveProperty('irrigationRequired');
      return { content: 'Irrigate at 6 AM.' };
    };
    const out = await runFarmAgent('Should I irrigate?', { farm, weather: { current: { temperature: 30, humidity: 50 }, forecast: [{ rainfallProbability: 0 }] } }, { config, chatFn });
    expect(out).toEqual({ reply: 'Irrigate at 6 AM.', toolsUsed: ['irrigation_advice'] });
  });

  it('rejects unknown tools and malformed args without crashing', async () => {
    let step = 0;
    const chatFn = async (cfg, messages) => {
      step += 1;
      if (step === 1) return { content: '', tool_calls: [call('delete_everything'), { id: 'b', function: { name: 'analyze_soil', arguments: '{bad json' } }] };
      const tools = messages.filter((m) => m.role === 'tool').map((m) => JSON.parse(m.content));
      expect(tools.every((t) => t.error)).toBe(true);
      return { content: 'Sorry, I could not look that up.' };
    };
    const out = await runFarmAgent('hi', { farm }, { config, chatFn });
    expect(out.toolsUsed).toEqual([]);
  });

  it('is bounded: a model that never stops calling tools throws (so chat falls back)', async () => {
    const chatFn = async () => ({ content: '', tool_calls: [call('get_weather')] });
    await expect(runFarmAgent('x', { farm }, { config, chatFn, maxSteps: 3 })).rejects.toThrow(/did not finish/);
  });

  it('throws without configuration', async () => {
    await expect(runFarmAgent('x', {}, { config: null, chatFn: async () => ({}) })).rejects.toThrow();
  });
});

describe('agent tools', () => {
  it('clamp and sanitise model-supplied numbers', async () => {
    const tools = buildTools({ farm });
    const soil = await tools.analyze_soil({ n: 1e9, p: 'abc', k: -5, ph: 99 });
    expect(soil).toHaveProperty('healthScore');
  });
  it('recent_scans requires a signed-in user', async () => {
    const tools = buildTools({ farm, userId: null });
    expect((await tools.recent_scans()).error).toMatch(/sign in/i);
  });
  it('search_schemes returns reference data', async () => {
    const out = await buildTools({ farm }).search_schemes({ query: 'kisan' });
    expect(out.schemes.length).toBeGreaterThan(0);
  });
});

describe('chat endpoint without an LLM', () => {
  it('uses the classic engine and reports no tools', async () => {
    const request = require('supertest');
    const app = require('../app');
    const res = await request(app).post('/api/chat').send({ message: 'hello', sessionId: 's1' });
    expect(res.status).toBe(200);
    expect(res.body.mode).toBe('classic');
    expect(res.body.toolsUsed).toEqual([]);
    expect(res.body.reply).toBeTruthy();
  });
});

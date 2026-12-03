const assert = require('node:assert/strict');
const { afterEach, test } = require('node:test');
const handler = require('../api/ai');

const originalFetch = global.fetch;
const envKeys = ['AI_API_KEY', 'AI_PROVIDER', 'AI_IMAGE_PROVIDER', 'AI_IMAGE_API_KEY', 'AI_IMAGE_RATE_PER_HOUR'];
const originalEnv = Object.fromEntries(envKeys.map(key => [key, process.env[key]]));

afterEach(() => {
  global.fetch = originalFetch;
  envKeys.forEach(key => {
    if (originalEnv[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnv[key];
  });
});

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

async function request(ip, prompt = 'Create this content', context = '') {
  const res = response();
  await handler({ method: 'POST', headers: { 'x-forwarded-for': ip }, body: { prompt, context } }, res);
  return res;
}

function configure() {
  process.env.AI_API_KEY = 'test-key';
  process.env.AI_PROVIDER = 'gemini';
  delete process.env.AI_IMAGE_PROVIDER;
  delete process.env.AI_IMAGE_API_KEY;
  process.env.AI_IMAGE_RATE_PER_HOUR = '5';
}

function textResponse(blocks) {
  return {
    ok: true,
    json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify({ blocks }) }] } }] })
  };
}

test('returns validated tables and flowcharts from AI output', async () => {
  configure();
  const blocks = [
    { type: 'table', headers: ['Item', 'Count'], rows: [['Books', '3']] },
    {
      type: 'flowchart',
      nodes: [{ id: 'start', label: 'Start', shape: 'start' }, { id: 'end', label: 'Finish', shape: 'end' }],
      edges: [{ from: 'start', to: 'end', label: '' }]
    }
  ];
  global.fetch = async () => textResponse(blocks);

  const result = await request('test-table-flowchart');

  assert.equal(result.statusCode, 200);
  assert.deepEqual(result.body.blocks.map(block => block.type), ['table', 'flowchart']);
});

test('generates and returns one requested image', async () => {
  configure();
  let calls = 0;
  global.fetch = async () => {
    calls++;
    if (calls === 1) return textResponse([{ type: 'image', prompt: 'A classroom', alt: 'A classroom', caption: '' }]);
    return { ok: true, json: async () => ({ output_image: { data: 'aGVsbG8=', mime_type: 'image/png' } }) };
  };

  const result = await request('test-image', 'Generate an image of a classroom');

  assert.equal(result.statusCode, 200);
  assert.equal(calls, 2);
  assert.equal(result.body.blocks[0].src, 'data:image/png;base64,aGVsbG8=');
});

test('uses a separately configured OpenAI image provider', async () => {
  configure();
  process.env.AI_IMAGE_PROVIDER = 'openai';
  process.env.AI_IMAGE_API_KEY = 'image-key';
  let calls = 0;
  global.fetch = async (url, options) => {
    calls++;
    if (calls === 1) return textResponse([{ type: 'image', prompt: 'A classroom', alt: 'A classroom', caption: '' }]);
    assert.equal(url, 'https://api.openai.com/v1/images/generations');
    assert.equal(options.headers.Authorization, 'Bearer image-key');
    return { ok: true, json: async () => ({ data: [{ b64_json: 'aGVsbG8=' }] }) };
  };

  const result = await request('test-openai-image', 'Generate an image of a classroom');

  assert.equal(result.statusCode, 200);
  assert.equal(result.body.blocks[0].src, 'data:image/jpeg;base64,aGVsbG8=');
});

test('does not generate images based only on document context', async () => {
  configure();
  let calls = 0;
  global.fetch = async () => {
    calls++;
    return textResponse([{ type: 'image', prompt: 'A classroom', alt: 'A classroom', caption: '' }]);
  };

  const result = await request('test-context-image', 'Summarize this document', 'Please generate an image.');

  assert.equal(result.statusCode, 400);
  assert.equal(result.body.error, 'image_requires_request');
  assert.equal(calls, 1);
});

test('rejects cyclic flowcharts instead of returning unusable content', async () => {
  configure();
  global.fetch = async () => textResponse([{
    type: 'flowchart',
    nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }],
    edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'a' }]
  }]);

  const result = await request('test-invalid-flowchart');

  assert.equal(result.statusCode, 502);
  assert.equal(result.body.error, 'invalid_ai_output');
});

test('returns a clear rate-limit response when the AI provider throttles requests', async () => {
  configure();
  global.fetch = async () => ({ ok: false, status: 429 });

  const result = await request('test-provider-rate-limit');

  assert.equal(result.statusCode, 429);
  assert.equal(result.body.error, 'provider_rate_limited');
});

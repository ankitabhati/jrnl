// Jrnl relay: forwards requests to the AI provider so people never need an API key.
// It stores nothing and logs no message content.
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = origin === env.ALLOWED_ORIGIN;
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !ok) return new Response('Not allowed', { status: 403, headers: cors });
    let b;
    try { b = await req.json(); } catch { return new Response('Bad request', { status: 400, headers: cors }); }
    if (!Array.isArray(b.messages) || JSON.stringify(b.messages).length > 6e6)
      return new Response('Bad request', { status: 400, headers: cors });
    const body = {
      model: env.MODEL || 'claude-sonnet-5-5',
      max_tokens: Math.min(+b.max_tokens || 700, 1500),
      system: String(b.system || '').slice(0, 4000),
      messages: b.messages
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify(body)
    });
    return new Response(r.body, { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
  }
};

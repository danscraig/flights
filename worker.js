// Optional Cloudflare Worker, only needed if the browser blocks the price requests (CORS).
// Deploy it, then paste its URL in Settings > Proxy URL. It only forwards to api.travelpayouts.com.
export default {
  async fetch(request) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET', 'Access-Control-Allow-Headers': '*' };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(request.url).searchParams.get('u');
    let target;
    try { target = new URL(u); } catch (e) { return new Response('bad url', { status: 400, headers: cors }); }
    if (target.hostname !== 'api.travelpayouts.com') return new Response('forbidden', { status: 403, headers: cors });
    const r = await fetch(target.toString());
    return new Response(r.body, { status: r.status, headers: Object.assign({ 'Content-Type': 'application/json' }, cors) });
  }
};

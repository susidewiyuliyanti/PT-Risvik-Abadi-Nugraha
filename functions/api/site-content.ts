const allowedOrigins = new Set(['https://ran-main.pages.dev','https://risvikabadinugraha.com','https://www.risvikabadinugraha.com']);
export const onRequest = async ({ request, env }: any) => {
  const origin = request.headers.get('Origin') || '';
  const headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60, s-maxage=60', 'Vary': 'Origin' });
  if (allowedOrigins.has(origin)) headers.set('Access-Control-Allow-Origin', origin);
  if (request.method === 'OPTIONS') {
    headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    return new Response(null, { status: 204, headers });
  }
  if (request.method !== 'GET') return new Response(JSON.stringify({ error: 'Method tidak diizinkan.' }), { status: 405, headers });
  if (!env.DB) return new Response(JSON.stringify({ error: 'Database belum terhubung.' }), { status: 503, headers });
  try {
    const result = await env.DB.prepare('SELECT content_key,content_value,content_type FROM site_content').all();
    const content: Record<string,string> = {};
    for (const item of result.results || []) content[String(item.content_key)] = String(item.content_value ?? '');
    return new Response(JSON.stringify({ content }), { headers });
  } catch {
    return new Response(JSON.stringify({ error: 'Konten website belum tersedia.' }), { status: 500, headers });
  }
};

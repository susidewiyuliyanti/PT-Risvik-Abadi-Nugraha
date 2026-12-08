const ADMIN_EMAILS = new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const authorized = (request: Request) => ['admin.risvikabadinugraha.com', 'ran-admin.pages.dev'].includes(new URL(request.url).hostname) && (request.headers.get('x-admin-authenticated-email') || '').toLowerCase() && ADMIN_EMAILS.has((request.headers.get('x-admin-authenticated-email') || '').toLowerCase());
export const onRequest = async ({ request, env }: any) => {
  if (!authorized(request)) return json({ error: 'Sesi admin tidak aktif. Silakan masuk kembali.' }, 403);
  if (!env.DB) return json({ error: 'Database belum terhubung.' }, 503);
  try {
    if (request.method === 'GET') {
      const result = await env.DB.prepare('SELECT content_key,content_value,content_type,updated_at FROM site_content ORDER BY content_key').all();
      return json({ items: result.results || [] });
    }
    if (request.method === 'POST' || request.method === 'PUT') {
      const body = await request.json() as any;
      const key = String(body.content_key || '').trim().slice(0, 120);
      const value = String(body.content_value ?? '').trim().slice(0, 10000);
      const type = ['text','image','url'].includes(body.content_type) ? body.content_type : 'text';
      if (!/^[a-zA-Z0-9._-]+$/.test(key)) return json({ error: 'Kunci konten hanya boleh berisi huruf, angka, titik, garis bawah, atau strip.' }, 400);
      await env.DB.prepare("INSERT INTO site_content (content_key,content_value,content_type,updated_at) VALUES (?,?,?,datetime('now')) ON CONFLICT(content_key) DO UPDATE SET content_value=excluded.content_value,content_type=excluded.content_type,updated_at=datetime('now')").bind(key,value,type).run();
      return json({ success: true });
    }
    if (request.method === 'DELETE') {
      const key = new URL(request.url).searchParams.get('key') || '';
      if (!/^[a-zA-Z0-9._-]{1,120}$/.test(key)) return json({ error: 'Kunci konten tidak valid.' }, 400);
      await env.DB.prepare('DELETE FROM site_content WHERE content_key=?').bind(key).run();
      return json({ success: true });
    }
    return json({ error: 'Method tidak diizinkan.' }, 405);
  } catch { return json({ error: 'Gagal memproses konten website.' }, 500); }
};

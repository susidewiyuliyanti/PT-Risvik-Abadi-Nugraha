const ADMIN_EMAILS = new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const authorized = (request: Request) => ['admin.risvikabadinugraha.com', 'ran-admin.pages.dev'].includes(new URL(request.url).hostname) && (request.headers.get('x-admin-authenticated-email') || '').toLowerCase() && ADMIN_EMAILS.has((request.headers.get('x-admin-authenticated-email') || '').toLowerCase());
export const onRequest = async ({ request, env }: any) => {
  if (!authorized(request)) return json({ error: 'Sesi admin tidak aktif. Silakan masuk kembali.' }, 403);
  if (!env.DB) return json({ error: 'Database belum terhubung.' }, 503);
  try {
    if (request.method === 'GET') {
      const result = await env.DB.prepare('SELECT * FROM marketing_campaigns ORDER BY id DESC').all();
      return json({ campaigns: (result.results || []).map((x: any) => ({ ...x, channels: JSON.parse(x.channels || '[]') })) });
    }
    if (request.method === 'POST' || request.method === 'PUT') {
      const b = await request.json() as any;
      const name = String(b.name || '').trim().slice(0, 160);
      if (!name) return json({ error: 'Nama kampanye wajib diisi.' }, 400);
      const objective = String(b.objective || '').trim().slice(0, 500);
      const channels = JSON.stringify(Array.isArray(b.channels) ? b.channels.filter((x: unknown) => ['Instagram','Facebook','TikTok','YouTube','WhatsApp','LinkedIn','Website'].includes(String(x))) : []);
      const audience = String(b.audience || '').trim().slice(0, 500);
      const caption = String(b.caption || '').trim().slice(0, 5000);
      const asset = String(b.asset_url || '').trim().slice(0, 1000);
      const budget = Math.max(0, Math.min(100000000000, Math.round(Number(b.budget) || 0)));
      const start = b.start_date ? String(b.start_date).slice(0,10) : null;
      const end = b.end_date ? String(b.end_date).slice(0,10) : null;
      const statuses = ['Draft','Terjadwal','Berjalan','Selesai','Dibatalkan'];
      const status = statuses.includes(b.status) ? b.status : 'Draft';
      if (request.method === 'POST') {
        await env.DB.prepare('INSERT INTO marketing_campaigns (name,objective,channels,audience,caption,asset_url,budget,start_date,end_date,status) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(name,objective,channels,audience,caption,asset,budget,start,end,status).run();
      } else {
        const id = Number(b.id);
        if (!Number.isInteger(id) || id < 1) return json({ error: 'ID kampanye tidak valid.' }, 400);
        const result = await env.DB.prepare("UPDATE marketing_campaigns SET name=?,objective=?,channels=?,audience=?,caption=?,asset_url=?,budget=?,start_date=?,end_date=?,status=?,updated_at=datetime('now') WHERE id=?").bind(name,objective,channels,audience,caption,asset,budget,start,end,status,id).run();
        if (!result.meta?.changes) return json({ error: 'Kampanye tidak ditemukan.' }, 404);
      }
      return json({ success: true });
    }
    if (request.method === 'DELETE') {
      const id = Number(new URL(request.url).searchParams.get('id'));
      if (!Number.isInteger(id) || id < 1) return json({ error: 'ID kampanye tidak valid.' }, 400);
      await env.DB.prepare('DELETE FROM marketing_campaigns WHERE id=?').bind(id).run();
      return json({ success: true });
    }
    return json({ error: 'Method tidak diizinkan.' }, 405);
  } catch { return json({ error: 'Gagal memproses marketing campaign.' }, 500); }
};

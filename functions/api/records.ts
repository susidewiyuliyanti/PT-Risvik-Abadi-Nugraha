const ADMIN_EMAILS = new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
function json(data: unknown, status = 200) { return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }); }
function authorized(request: Request) { const url = new URL(request.url); return ['admin.risvikabadinugraha.com', 'ran-admin.pages.dev'].includes(url.hostname) && (request.headers.get('x-admin-authenticated-email') || '').toLowerCase() && ADMIN_EMAILS.has((request.headers.get('x-admin-authenticated-email') || '').toLowerCase()); }
export const onRequest = async ({ request, env }: any) => {
  if (!authorized(request)) return json({ error: 'Sesi admin tidak aktif. Silakan masuk kembali.' }, 403);
  if (!env.DB) return json({ error: 'Database belum terhubung.' }, 503);
  try {
    if (request.method === 'GET') {
      const result = await env.DB.prepare('SELECT id,title,category,description,status,created_at FROM admin_records ORDER BY id DESC').all();
      return json({ records: result.results || [] });
    }
    if (request.method === 'POST' || request.method === 'PUT') {
      const body = await request.json() as any;
      const title = String(body.title || '').trim().slice(0, 140);
      const category = String(body.category || 'Umum').trim().slice(0, 60);
      const description = String(body.description || '').trim().slice(0, 3000);
      const status = ['Aktif','Arsip','Nonaktif'].includes(body.status) ? body.status : 'Aktif';
      if (!title) return json({ error: 'Nama data wajib diisi.' }, 400);
      if (request.method === 'POST') {
        await env.DB.prepare('INSERT INTO admin_records (title,category,description,status) VALUES (?,?,?,?)').bind(title,category,description,status).run();
      } else {
        const id = Number(body.id);
        if (!Number.isInteger(id) || id < 1) return json({ error: 'ID data tidak valid.' }, 400);
        const result = await env.DB.prepare('UPDATE admin_records SET title=?,category=?,description=?,status=? WHERE id=?').bind(title,category,description,status,id).run();
        if (!result.meta?.changes) return json({ error: 'Data tidak ditemukan.' }, 404);
      }
      return json({ success: true });
    }
    if (request.method === 'DELETE') {
      const id = Number(new URL(request.url).searchParams.get('id'));
      if (!Number.isInteger(id) || id < 1) return json({ error: 'ID data tidak valid.' }, 400);
      const result = await env.DB.prepare('DELETE FROM admin_records WHERE id=?').bind(id).run();
      if (!result.meta?.changes) return json({ error: 'Data tidak ditemukan.' }, 404);
      return json({ success: true });
    }
    return json({ error: 'Method tidak diizinkan.' }, 405);
  } catch (error) {
    return json({ error: 'Terjadi kesalahan saat memproses data.' }, 500);
  }
};

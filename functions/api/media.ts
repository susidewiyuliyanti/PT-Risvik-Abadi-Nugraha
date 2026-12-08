const ADMIN_EMAILS = new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
const authorized = (request: Request) => ['admin.risvikabadinugraha.com', 'ran-admin.pages.dev'].includes(new URL(request.url).hostname) && (request.headers.get('x-admin-authenticated-email') || '').toLowerCase() && ADMIN_EMAILS.has((request.headers.get('x-admin-authenticated-email') || '').toLowerCase());
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const safeKey = (value: string) => value.startsWith('uploads/') && !value.includes('..') && !value.includes('\\') && value.length < 240;
export const onRequest = async ({ request, env }: any) => {
  if (!env.MEDIA) return json({ error: 'Penyimpanan media belum terhubung.' }, 503);
  const url = new URL(request.url);
  if (request.method === 'GET' && url.searchParams.has('key')) {
    const key = url.searchParams.get('key') || '';
    if (!safeKey(key)) return new Response('Not found', { status: 404 });
    const object = await env.MEDIA.get(key);
    if (!object) return new Response('Not found', { status: 404 });
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Content-Disposition', 'inline');
    return new Response(object.body, { headers });
  }
  if (!authorized(request)) return json({ error: 'Sesi admin tidak aktif. Silakan masuk kembali.' }, 403);
  if (request.method === 'GET' && url.searchParams.get('list') === '1') {
    const listed = await env.MEDIA.list({ prefix: 'uploads/', limit: 200, include: ['httpMetadata','customMetadata'] });
    return json({ files: (listed.objects || []).map((o: any) => ({ key: o.key, size: o.size, uploaded: o.uploaded, contentType: o.httpMetadata?.contentType || '', url: '/api/media?key=' + encodeURIComponent(o.key) })) });
  }
  if (request.method === 'POST') {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) return json({ error: 'Pilih file gambar terlebih dahulu.' }, 400);
    const allowed = ['image/jpeg','image/png','image/webp','image/gif','image/avif'];
    if (!allowed.includes(file.type)) return json({ error: 'Format yang didukung: JPG, PNG, WEBP, GIF, AVIF.' }, 415);
    if (file.size > 8 * 1024 * 1024) return json({ error: 'Ukuran gambar maksimal 8 MB.' }, 413);
    const clean = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(-90) || 'image';
    const key = 'uploads/' + crypto.randomUUID() + '-' + clean;
    await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: file.type, cacheControl: 'public, max-age=31536000, immutable' }, customMetadata: { originalName: file.name.slice(0,180), uploadedBy: (request.headers.get('x-admin-authenticated-email') || '').toLowerCase() } });
    return json({ success: true, key, url: '/api/media?key=' + encodeURIComponent(key), name: file.name, size: file.size });
  }
  if (request.method === 'DELETE') {
    const key = url.searchParams.get('key') || '';
    if (!safeKey(key)) return json({ error: 'File tidak valid.' }, 400);
    await env.MEDIA.delete(key);
    return json({ success: true });
  }
  return json({ error: 'Method tidak diizinkan.' }, 405);
};

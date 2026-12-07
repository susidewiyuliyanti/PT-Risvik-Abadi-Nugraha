const ADMIN_HOST = 'admin.rivsikabadinugraha.com';
const ADMIN_EMAIL = 'rivsikabadinugraha@gmail.com';
export const onRequest = async ({ request, next }: any) => {
  const url = new URL(request.url);
  // The Pages default hostname and deployment aliases must never expose the admin app or its API.
  if (url.hostname !== ADMIN_HOST) {
    return new Response('Not Found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  const email = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
  if (email !== ADMIN_EMAIL) {
    return new Response('Akses admin ditolak. Login menggunakan email admin resmi melalui Cloudflare Access.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  return next();
};

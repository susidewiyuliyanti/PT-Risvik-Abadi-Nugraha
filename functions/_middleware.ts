const ADMIN_HOST = 'admin.rivsikabadinugraha.com';
const ADMIN_EMAIL = 'rivsikabadinugraha@gmail.com';

export const onRequest = async ({ request, next }: any) => {
  const url = new URL(request.url);

  // The main website and Pages deployment previews must remain publicly accessible.
  // Only apply the admin email check when this middleware receives the admin hostname.
  if (url.hostname !== ADMIN_HOST) {
    return next();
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

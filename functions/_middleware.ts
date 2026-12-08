const ADMIN_HOST = 'admin.rivsikabadinugraha.com';
const ADMIN_PAGES_HOST = 'ran-admin.pages.dev';
const ADMIN_EMAIL = 'rivsikabadinugraha@gmail.com';

export const onRequest = async ({ request, next }: any) => {
  const url = new URL(request.url);
  const isAdminPagesHost = url.hostname === ADMIN_PAGES_HOST || url.hostname.endsWith('.' + ADMIN_PAGES_HOST);

  // The public website reads published content from this single unauthenticated, read-only endpoint.
  if (isAdminPagesHost && ((url.pathname === '/api/site-content' && (request.method === 'GET' || request.method === 'OPTIONS')) || (url.pathname === '/api/media' && request.method === 'GET' && url.searchParams.has('key')))) {
    return next();
  }

  // Do not expose the admin dashboard or its write APIs on the default Pages hostname.
  if (isAdminPagesHost) {
    return new Response('Gunakan alamat admin resmi: https://admin.rivsikabadinugraha.com', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  // The main website and its deployment previews remain publicly accessible.
  if (url.hostname !== ADMIN_HOST) return next();

  const email = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
  if (email !== ADMIN_EMAIL) {
    return new Response('Akses admin ditolak. Login menggunakan email admin resmi melalui Cloudflare Access.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  return next();
};

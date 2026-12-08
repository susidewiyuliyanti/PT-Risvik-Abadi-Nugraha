const ADMIN_HOSTS = new Set(['admin.rivsikabadinugraha.com', 'admin.risvikabadinugraha.com', 'ran-admin.pages.dev']);
const ADMIN_EMAIL = 'rivsikabadinugraha@gmail.com';

export const onRequest = async ({ request, next }: any) => {
  const url = new URL(request.url);
  const isAdminHost = ADMIN_HOSTS.has(url.hostname);

  // Public website may read published content and public media without an admin session.
  if (isAdminHost && ((url.pathname === '/api/site-content' && (request.method === 'GET' || request.method === 'OPTIONS')) || (url.pathname === '/api/media' && request.method === 'GET' && url.searchParams.has('key')))) {
    return next();
  }

  if (!isAdminHost) return next();

  // Both admin hostnames require the same Cloudflare Access identity.
  const email = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
  if (email !== ADMIN_EMAIL) {
    return new Response('Akses admin ditolak. Login menggunakan email admin resmi melalui Cloudflare Access.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  return next();
};

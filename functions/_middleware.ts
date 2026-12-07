const ADMIN_HOST = 'admin.rivsikabadinugraha.com';
const ADMIN_EMAIL = 'rivsikabadinugraha@gmail.com';
export const onRequest = async ({ request, next }: any) => {
  const url = new URL(request.url);
  if (url.hostname === ADMIN_HOST) {
    const email = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
    if (email !== ADMIN_EMAIL) {
      return new Response('Akses admin ditolak. Silakan login menggunakan akun admin resmi.', {
        status: 403,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
  }
  return next();
};

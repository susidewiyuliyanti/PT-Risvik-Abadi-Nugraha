const WORKER = 'https://ran-mailbox.susidewiyuliyanti.workers.dev';
export const onRequest = async ({request}: any) => {
  const incoming = new URL(request.url);
  let target = new URL(WORKER);
  if (request.method === 'GET' && incoming.searchParams.has('id')) {
    target.pathname = '/messages/' + encodeURIComponent(incoming.searchParams.get('id') || '');
  } else if (request.method === 'GET') {
    target.pathname = '/messages';
    const mailbox = incoming.searchParams.get('mailbox') || '';
    target.searchParams.set('mailbox', mailbox);
  } else if (request.method === 'POST') {
    target.pathname = '/send';
  } else {
    return new Response(JSON.stringify({error:'Method tidak diizinkan.'}),{status:405,headers:{'Content-Type':'application/json'}});
  }
  const headers = new Headers({'Accept':'application/json'});
  const cookie = request.headers.get('Cookie');
  if (cookie) headers.set('Cookie', cookie);
  let body: ArrayBuffer | undefined;
  if (request.method !== 'GET') {
    headers.set('Content-Type','application/json');
    body = await request.arrayBuffer();
  }
  try {
    const upstream = await fetch(target.toString(), {method:request.method,headers,body});
    return new Response(await upstream.arrayBuffer(),{status:upstream.status,headers:{'Content-Type':upstream.headers.get('Content-Type') || 'application/json','Cache-Control':'no-store'}});
  } catch {
    return new Response(JSON.stringify({error:'Layanan mailbox Cloudflare belum dapat dijangkau.'}),{status:502,headers:{'Content-Type':'application/json'}});
  }
};
const WORKER = 'https://ran-mailbox.susidewiyuliyanti.workers.dev';
const OWNER = 'risvikabadinugraha@gmail.com';
const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
const enc=(s:string)=>new TextEncoder().encode(s);
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sha(value:string){return b64(new Uint8Array(await crypto.subtle.digest('SHA-256',enc(value))));}
function sessionToken(request:Request){return (request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('ran_admin_session='))?.slice(18)||'';}
export const onRequest = async ({request,env}: any) => {
  const incoming = new URL(request.url);
  const token=sessionToken(request);
  if(token&&env.DB){
    const session=await env.DB.prepare('SELECT email,expires_at FROM admin_sessions WHERE token_hash=?').bind(await sha(token)).first();
    if(session&&String(session.email).toLowerCase()===OWNER&&Number(session.expires_at)>Date.now()/1000){
      if(request.method==='GET'&&!incoming.searchParams.has('id')&&incoming.searchParams.get('mailbox')==='all'){
        const rows=await env.DB.prepare('SELECT id,mailbox,sender,recipient,subject,message_id,in_reply_to,received_at,is_read,folder FROM ran_mail_messages ORDER BY received_at DESC').all();
        return json({messages:rows.results||[],admin:OWNER,scope:'all'});
      }

      if(request.method==='POST')return json({error:'Akun Owner hanya memiliki akses pemantauan. Kirim email dari mailbox admin masing-masing.'},403);
    }
  }
  let target = new URL(WORKER);
  if(request.method==='GET'&&incoming.searchParams.has('attachment')){
    target.pathname='/messages/'+encodeURIComponent(incoming.searchParams.get('id')||'')+'/attachments/'+encodeURIComponent(incoming.searchParams.get('attachment')||'');
  } else if (request.method === 'GET' && incoming.searchParams.has('id')) {
    target.pathname = '/messages/' + encodeURIComponent(incoming.searchParams.get('id') || '');
  } else if (request.method === 'GET') {
    target.pathname = '/messages';
    const mailbox = incoming.searchParams.get('mailbox') || '';
    target.searchParams.set('mailbox', mailbox);
  } else if (request.method === 'POST') {
    target.pathname = '/send';
  } else {
    return json({error:'Method tidak diizinkan.'},405);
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
    const responseHeaders=new Headers({'Content-Type':upstream.headers.get('Content-Type')||'application/json','Cache-Control':'private, no-store'}); for(const h of ['Content-Disposition','Content-Length','X-Content-Type-Options']){const v=upstream.headers.get(h);if(v)responseHeaders.set(h,v);} return new Response(await upstream.arrayBuffer(),{status:upstream.status,headers:responseHeaders});
  } catch {
    return json({error:'Layanan mailbox Cloudflare belum dapat dijangkau.'},502);
  }
};
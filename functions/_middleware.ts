const ADMIN_HOSTS=new Set(['admin.risvikabadinugraha.com','ran-admin.pages.dev']);
const ADMIN_EMAILS=new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
const enc=(s:string)=>new TextEncoder().encode(s);
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sha(value:string){return b64(new Uint8Array(await crypto.subtle.digest('SHA-256',enc(value))));}
function json(status:number){return new Response(JSON.stringify({error:'Sesi admin tidak valid. Silakan login kembali.'}),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});}
export const onRequest=async({request,next,env}:any)=>{
 const url=new URL(request.url);
 if(!ADMIN_HOSTS.has(url.hostname))return next();
 if(url.pathname==='/api/auth')return next();
 if((url.pathname==='/api/site-content'&&(request.method==='GET'||request.method==='OPTIONS'))||(url.pathname==='/api/media'&&request.method==='GET'&&url.searchParams.has('key')))return next();
 if(!url.pathname.startsWith('/api/'))return next();
 const token=(request.headers.get('Cookie')||'').split(';').map((x:string)=>x.trim()).find((x:string)=>x.startsWith('ran_admin_session='))?.slice(18)||'';
 if(!token||!env.DB)return json(401);
 try{
  const row=await env.DB.prepare('SELECT email,expires_at FROM admin_sessions WHERE token_hash=?').bind(await sha(token)).first();
  if(!row||!ADMIN_EMAILS.has(row.email)||Number(row.expires_at)<=Date.now()/1000)return json(401);
  const headers=new Headers(request.headers);headers.set('x-admin-authenticated-email',String(row.email));
  return next(new Request(request,{headers}));
 }catch{return json(401);}
};
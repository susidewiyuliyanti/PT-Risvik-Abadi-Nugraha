const ADMIN_HOSTS=new Set(['admin.risvikabadinugraha.com','ran-admin.pages.dev']);
const enc=(s:string)=>new TextEncoder().encode(s);
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sign(value:string,secret:string){const key=await crypto.subtle.importKey('raw',enc(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc(value))));}
function json(status:number){return new Response(JSON.stringify({error:'Sesi admin tidak valid. Silakan login kembali.'}),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});}
export const onRequest=async({request,next,env}:any)=>{
 const url=new URL(request.url);
 if(!ADMIN_HOSTS.has(url.hostname))return next();
 if(url.pathname==='/api/auth')return next();
 if((url.pathname==='/api/site-content'&&(request.method==='GET'||request.method==='OPTIONS'))||(url.pathname==='/api/media'&&request.method==='GET'&&url.searchParams.has('key')))return next();
 if(!url.pathname.startsWith('/api/'))return next();
 const raw=request.headers.get('Cookie')||'';
 const token=raw.split(';').map((x:string)=>x.trim()).find((x:string)=>x.startsWith('ran_admin_session='))?.slice('ran_admin_session='.length)||'';
 if(!token||!env.ADMIN_SESSION_SECRET)return json(401);
 const [payload,sig]=token.split('.');
 if(!payload||!sig||sig!==await sign(payload,env.ADMIN_SESSION_SECRET))return json(401);
 try{
  const decoded=JSON.parse(atob(payload.replace(/-/g,'+').replace(/_/g,'/')));
  const allowed=String(env.ADMIN_EMAILS||'rivsikabadinugraha@gmail.com').split(',').map((x:string)=>x.trim().toLowerCase());
  if(!decoded.email||decoded.exp<Date.now()/1000||!allowed.includes(String(decoded.email).toLowerCase()))return json(401);
  const headers=new Headers(request.headers);headers.set('x-admin-authenticated-email',String(decoded.email).toLowerCase());
  return next(new Request(request,{headers}));
 }catch{return json(401);}
};
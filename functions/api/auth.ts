const json=(data:unknown,status=200,headers?:HeadersInit)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...(headers||{})}});
const enc=(s:string)=>new TextEncoder().encode(s);
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function hmac(value:string,secret:string){const key=await crypto.subtle.importKey('raw',enc(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc(value))));}
async function passwordHash(password:string,salt:string){return b64(new Uint8Array(await crypto.subtle.digest('SHA-256',enc(salt+':'+password))));}
export const onRequest=async({request,env}:any)=>{
 const allowed=String(env.ADMIN_EMAILS||'rivsikabadinugraha@gmail.com').split(',').map((x:string)=>x.trim().toLowerCase()).filter(Boolean);
 if(request.method==='POST'){
  const body=await request.json().catch(()=>({})) as any;
  const email=String(body.email||'').trim().toLowerCase(),password=String(body.password||'');
  if(!allowed.includes(email))return json({error:'Email ini tidak terdaftar sebagai administrator.'},403);
  if(!env.ADMIN_PASSWORD_HASH||!env.ADMIN_PASSWORD_SALT||!env.ADMIN_SESSION_SECRET)return json({error:'Konfigurasi autentikasi admin belum lengkap.'},503);
  if(await passwordHash(password,env.ADMIN_PASSWORD_SALT)!==env.ADMIN_PASSWORD_HASH)return json({error:'Email atau password tidak sesuai.'},401);
  const payload=b64(enc(JSON.stringify({email,exp:Math.floor(Date.now()/1000)+28800})));
  const token=payload+'.'+await hmac(payload,env.ADMIN_SESSION_SECRET);
  return json({success:true,email},200,{'Set-Cookie':'ran_admin_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800'});
 }
 if(request.method==='GET'){
  const token=(request.headers.get('Cookie')||'').split(';').map((x:string)=>x.trim()).find((x:string)=>x.startsWith('ran_admin_session='))?.slice(18)||'';
  const [payload,sig]=token.split('.');
  if(!payload||!sig||!env.ADMIN_SESSION_SECRET)return json({authenticated:false});
  if(sig!==await hmac(payload,env.ADMIN_SESSION_SECRET))return json({authenticated:false});
  try{const d=JSON.parse(atob(payload.replace(/-/g,'+').replace(/_/g,'/')));return json({authenticated:d.exp>Date.now()/1000&&allowed.includes(d.email),email:d.email});}catch{return json({authenticated:false});}
 }
 if(request.method==='DELETE')return json({success:true},200,{'Set-Cookie':'ran_admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'});
 return json({error:'Method tidak diizinkan.'},405);
};
const ADMIN_EMAILS=new Set(['risvikabadinugraha@gmail.com','support@risvikabadinugraha.com','marketing1@risvikabadinugraha.com','andra@risvikabadinugraha.com']);
const SALT='qchEy-r79YvhIJw33BKApQ';
const PASSWORD_HASH='yei5zDQa5g8LFz-Qi5MXNf1QI109csg5FdPhhbluaSo';
const json=(data:unknown,status=200,headers?:HeadersInit)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...(headers||{})}});
const enc=(s:string)=>new TextEncoder().encode(s);
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sha(value:string){return b64(new Uint8Array(await crypto.subtle.digest('SHA-256',enc(value))));}
async function verifyPassword(password:string){
 const normalized=SALT.replace(/-/g,'+').replace(/_/g,'/');
 const padded=normalized.padEnd(Math.ceil(normalized.length/4)*4,'=');
 const salt=Uint8Array.from(atob(padded),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',enc(password),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},key,256);
 return b64(new Uint8Array(bits))===PASSWORD_HASH;
}
export const onRequest=async({request,env}:any)=>{
 try {
  if(!env.DB)return json({error:'Database admin belum terhubung.'},503);
  if(request.method==='POST'){
   const body=await request.json().catch(()=>({})) as any;
   const email=String(body.email||'').trim().toLowerCase(),password=String(body.password||'');
   if(!ADMIN_EMAILS.has(email))return json({error:'Email ini tidak terdaftar sebagai administrator.'},403);
   if(!await verifyPassword(password))return json({error:'Email atau password tidak sesuai.'},401);
   await env.DB.prepare('CREATE TABLE IF NOT EXISTS admin_sessions (token_hash TEXT PRIMARY KEY, email TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)').run();
   await env.DB.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').bind(Math.floor(Date.now()/1000)).run();
   const bytes=new Uint8Array(32);crypto.getRandomValues(bytes);const token=b64(bytes);const expires=Math.floor(Date.now()/1000)+28800;
   await env.DB.prepare('INSERT INTO admin_sessions (token_hash,email,expires_at) VALUES (?,?,?)').bind(await sha(token),email,expires).run();
   return json({success:true,email},200,{'Set-Cookie':'ran_admin_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800'});
  }
  if(request.method==='GET'){
   await env.DB.prepare('CREATE TABLE IF NOT EXISTS admin_sessions (token_hash TEXT PRIMARY KEY, email TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)').run();
   const token=(request.headers.get('Cookie')||'').split(';').map((x:string)=>x.trim()).find((x:string)=>x.startsWith('ran_admin_session='))?.slice(18)||'';
   if(!token)return json({authenticated:false});
   const row=await env.DB.prepare('SELECT email,expires_at FROM admin_sessions WHERE token_hash=?').bind(await sha(token)).first();
   return json({authenticated:!!row&&ADMIN_EMAILS.has(row.email)&&Number(row.expires_at)>Date.now()/1000,email:row?.email||null});
  }
  if(request.method==='DELETE'){
   const token=(request.headers.get('Cookie')||'').split(';').map((x:string)=>x.trim()).find((x:string)=>x.startsWith('ran_admin_session='))?.slice(18)||'';
   if(token)await env.DB.prepare('DELETE FROM admin_sessions WHERE token_hash=?').bind(await sha(token)).run();
   return json({success:true},200,{'Set-Cookie':'ran_admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'});
  }
  return json({error:'Method tidak diizinkan.'},405);
 } catch(error) {
  return json({error:'Kesalahan autentikasi server: '+(error instanceof Error?error.message:'unknown')},500);
 }
};
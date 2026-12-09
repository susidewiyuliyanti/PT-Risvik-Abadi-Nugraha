import { useEffect, useMemo, useState } from 'react';
import { Activity, Archive, Building2, ClipboardList, FilePlus2, LogOut, Pencil, Plus, Search, ShieldCheck, Trash2, X, Image, Megaphone, Upload, Copy, ExternalLink, RefreshCw, CalendarDays, Wallet, Globe, Save, FileImage, Mail } from 'lucide-react';

type RecordItem = { id:number; title:string; category:string; description:string; status:string; created_at:string };
type ContentItem = { content_key:string; content_value:string; content_type:'text'|'image'|'url'; updated_at:string };
type MediaItem = { key:string; size:number; uploaded:string; contentType:string; url:string };
type Campaign = { id:number; name:string; objective:string; channels:string[]; audience:string; caption:string; asset_url:string; budget:number; start_date:string|null; end_date:string|null; status:string };
type MailMessage = { id:string; mailbox:string; sender:string; recipient:string; subject:string; received_at:string; is_read:number; folder:string };
const emptyRecord = { title:'', category:'Umum', description:'', status:'Aktif' };
const emptyContent = { content_key:'', content_value:'', content_type:'text' as 'text'|'image'|'url' };
const emptyCampaign = { name:'', objective:'', channels:['Instagram'] as string[], audience:'', caption:'', asset_url:'', budget:0, start_date:'', end_date:'', status:'Draft' };
const CHANNELS = ['Instagram','Facebook','TikTok','YouTube','WhatsApp','LinkedIn','Website'];

const RAN_LOGO_URL = 'https://risvikabadinugraha.com/assets/aistudio/WhatsApp_Image_2026-12-08_at_00.24.51_45d85be1.png';
const STATIC_MEDIA = [
  ['pabrik-depan.jpg','Foto pabrik depan'],['lini-jahit.jpg','Lini jahit'],['area-produksi.jpg','Area produksi'],['gudang-polri.jpg','Gudang / pengemasan'],['ruang-rapat.jpg','Ruang rapat'],
  ['ransel-polri.jpg','Ransel POLRI'],['set-tas-polri.jpg','Set tas POLRI'],['ransel-tni-hijau.jpg','Ransel TNI hijau'],['ransel-tni-loreng.jpg','Ransel TNI loreng'],['duffel-tni.jpg','Duffel TNI'],
  ['duffel-horizontal.jpg','Duffel horizontal'],['paket-akpol.jpg','Paket AKPOL'],['draghim-harness.jpg','Draghim harness'],['kopelrim-hitam.jpg','Kopelrim hitam'],['kopelrim-putih.jpg','Kopelrim putih'],
  ['kopelrim-set.jpg','Set kopelrim'],['pouch-tactical.jpg','Pouch tactical'],['ransel-serut-tni.jpg','Ransel serut TNI'],['handuk-tni.jpg','Handuk TNI'],['selimut-tni.jpg','Selimut TNI'],
  ['tas-akpol.jpg','Tas AKPOL'],['tas-dinas-hijau.jpg','Tas dinas hijau'],['veples-tni.jpg','Veples TNI']
].map(([file,name])=>({key:file,name,url:'https://risvikabadinugraha.com/assets/ran/'+file}));
const IMAGE_TARGETS = [
  ['hero.image','Foto utama / banner website'],
  ['facility.image.facade','Fasilitas: Gedung workshop'],['facility.image.sewing-line','Fasilitas: Lini jahit'],['facility.image.machinery','Fasilitas: Area mesin'],['facility.image.warehouse','Fasilitas: Gudang'],['facility.image.meeting-room','Fasilitas: Ruang rapat'],
  ['product.image.ransel-taktis-polri','Produk: Ransel taktis POLRI'],['product.image.paket-tas-dinas-polri','Produk: Set tas dinas POLRI'],['product.image.ransel-lapangan-tni','Produk: Ransel lapangan TNI'],['product.image.ransel-loreng-ergonomis','Produk: Ransel loreng'],['product.image.duffel-kantong-tidur','Produk: Duffel TNI'],['product.image.duffel-operasional-horizontal','Produk: Duffel operasional'],['product.image.paket-tas-pendidikan','Produk: Paket tas pendidikan'],['product.image.draghim-tkdn','Produk: Draghim TKDN'],['product.image.kopelrim-taktis-hitam','Produk: Kopelrim hitam'],['product.image.kopelrim-putih-provost','Produk: Kopelrim putih'],['product.image.pouch-magazen-modular','Produk: Pouch tactical'],['product.image.veples-lapangan-tni','Produk: Veples TNI'],['product.image.selimut-handuk-dinas','Produk: Selimut / handuk dinas']
];

export default function AdminApp() {
  const [tab,setTab] = useState<'overview'|'records'|'content'|'campaigns'|'email'>('overview');
  const [items,setItems] = useState<RecordItem[]>([]);
  const [content,setContent] = useState<ContentItem[]>([]);
  const [media,setMedia] = useState<MediaItem[]>([]);
  const [imageTarget,setImageTarget] = useState('hero.image');
  const [campaigns,setCampaigns] = useState<Campaign[]>([]);
  const [recordForm,setRecordForm] = useState(emptyRecord);
  const [contentForm,setContentForm] = useState(emptyContent);
  const [campaignForm,setCampaignForm] = useState(emptyCampaign);
  const [editingRecord,setEditingRecord] = useState<number|null>(null);
  const [editingCampaign,setEditingCampaign] = useState<number|null>(null);
  const [showRecord,setShowRecord] = useState(false);
  const [showContent,setShowContent] = useState(false);
  const [showCampaign,setShowCampaign] = useState(false);
  const [query,setQuery] = useState('');
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [authenticated,setAuthenticated] = useState(false);
  const [currentAdmin,setCurrentAdmin] = useState('');
  const [authChecking,setAuthChecking] = useState(true);
  const [loginEmail,setLoginEmail] = useState('');
  const [loginPassword,setLoginPassword] = useState('');
  const [loginError,setLoginError] = useState('');
  const [loginBusy,setLoginBusy] = useState(false);
  const [mailbox,setMailbox] = useState('support@risvikabadinugraha.com');
  const [mailMessages,setMailMessages] = useState<MailMessage[]>([]);
  const [mailFilter,setMailFilter] = useState<'inbox'|'sent'|'all'>('inbox');
  const [mailSearch,setMailSearch] = useState('');
  const [selectedMail,setSelectedMail] = useState<any>(null);
  const [mailRaw,setMailRaw] = useState('');
  const [mailLoading,setMailLoading] = useState(false);
  const [mailCompose,setMailCompose] = useState(false);
  const [mailTo,setMailTo] = useState('');
  const [mailSubject,setMailSubject] = useState('');
  const [mailBody,setMailBody] = useState('');
  const [mailFrom,setMailFrom] = useState('support@risvikabadinugraha.com');
  const [mailSendBusy,setMailSendBusy] = useState(false);

  async function api(url:string, init:RequestInit={}) {
    const res = await fetch(url,{...init,credentials:'same-origin'});
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.error || (res.status===401||res.status===403?'Sesi admin berakhir. Silakan login kembali.':'Permintaan gagal.'));
    return data;
  }
  async function loadAll() {
    setBusy(true); setError('');
    try {
      const [r,c,m,k] = await Promise.all([api('/api/records'),api('/api/content'),api('/api/media?list=1'),api('/api/campaigns')]);
      setItems(r.records||[]); setContent(c.items||[]); setMedia(m.files||[]); setCampaigns(k.campaigns||[]);
    } catch(e) { setError(e instanceof Error?e.message:'Gagal memuat dashboard.'); }
    finally { setBusy(false); }
  }
  async function loadMail() {
    setMailLoading(true);
    try { const isOwner=currentAdmin==='risvikabadinugraha@gmail.com'; if(!currentAdmin||(!isOwner&&currentAdmin!==mailbox))throw new Error('Kotak surat hanya dapat dibuka oleh akun pemiliknya.'); const target=isOwner?'all':currentAdmin; const d=await api('/api/mail?mailbox='+encodeURIComponent(target)); setMailMessages(d.messages||[]); }
    catch(e) { setError(e instanceof Error?e.message:'Gagal memuat inbox.'); }
    finally { setMailLoading(false); }
  }
  async function openMail(id:string) {
    try { const d=await api('/api/mail?id='+encodeURIComponent(id)); setSelectedMail(d.message); setMailRaw(d.raw||''); }
    catch(e) { setError(e instanceof Error?e.message:'Gagal membuka email.'); }
  }
  async function sendMail(e:React.FormEvent) {
    e.preventDefault(); setMailSendBusy(true); setError('');
    try {
      await api('/api/mail',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({from:currentAdmin,to:mailTo,subject:mailSubject,text:mailBody})});
      setMailCompose(false);setMailFrom(currentAdmin);setMailTo('');setMailSubject('');setMailBody('');await loadMail();flash('Email diteruskan ke layanan pengiriman Cloudflare.');
    } catch(err) { setError(err instanceof Error?err.message:'Pengiriman email gagal.'); }
    finally { setMailSendBusy(false); }
  }
  useEffect(()=>{ if(tab==='email'&&authenticated&&(currentAdmin==='risvikabadinugraha@gmail.com'||(currentAdmin.endsWith('@risvikabadinugraha.com')&&currentAdmin===mailbox)))void loadMail(); },[tab,mailbox,authenticated,currentAdmin]);

  useEffect(()=>{ fetch('/api/auth',{credentials:'same-origin'}).then(r=>r.json()).then(d=>{ if(d.authenticated){setAuthenticated(true);setCurrentAdmin(String(d.email||'').toLowerCase());setMailbox(String(d.email||'').toLowerCase()==='risvikabadinugraha@gmail.com'?'all':String(d.email||'').toLowerCase());setMailFrom(String(d.email||'').toLowerCase());void loadAll();} }).catch(()=>{}).finally(()=>setAuthChecking(false)); },[]);
  async function doLogin(e:React.FormEvent){e.preventDefault();setLoginBusy(true);setLoginError('');try{const r=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({email:loginEmail,password:loginPassword})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Login gagal.');setAuthenticated(true);setCurrentAdmin(String(d.email||loginEmail).toLowerCase());setMailbox(String(d.email||loginEmail).toLowerCase()==='risvikabadinugraha@gmail.com'?'all':String(d.email||loginEmail).toLowerCase());setMailFrom(String(d.email||loginEmail).toLowerCase());setLoginPassword('');await loadAll();}catch(err){setLoginError(err instanceof Error?err.message:'Login gagal.');}finally{setLoginBusy(false);}}
  async function doLogout(){await fetch('/api/auth',{method:'DELETE',credentials:'same-origin'});setAuthenticated(false);setCurrentAdmin('');setMailbox('');setMailMessages([]);setSelectedMail(null);setItems([]);setContent([]);setMedia([]);setCampaigns([]);setLoginPassword('');setTab('overview');}
  const filtered = useMemo(()=>items.filter(x=>[x.title,x.category,x.description,x.status].join(' ').toLowerCase().includes(query.toLowerCase())),[items,query]);
  const active = items.filter(x=>x.status==='Aktif').length;
  const runningCampaigns = campaigns.filter(x=>x.status==='Berjalan').length;
  const visibleMailMessages = mailMessages.filter(m=>(mailFilter==='all'||m.folder===mailFilter)&&[m.sender,m.recipient,m.subject,m.mailbox].join(' ').toLowerCase().includes(mailSearch.toLowerCase()));
  const formatBytes = (n:number)=> n<1024*1024 ? (n/1024).toFixed(0)+' KB' : (n/1024/1024).toFixed(1)+' MB';
  const mediaUrl = (key:string)=>window.location.origin+'/api/media?key='+encodeURIComponent(key);
  function flash(message:string) { setNotice(message); window.setTimeout(()=>setNotice(''),3500); }

  async function uploadImage(file:File) {
    const body = new FormData(); body.append('file',file);
    const res = await fetch('/api/media',{method:'POST',body,credentials:'same-origin'});
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.error||'Upload gagal.');
    await loadMedia();
    return mediaUrl(data.key);
  }
  async function loadMedia() { const d=await api('/api/media?list=1'); setMedia(d.files||[]); }
  async function applyImage(url:string,name:string) {
    setBusy(true); setError('');
    try {
      await api('/api/content',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content_key:imageTarget,content_value:url,content_type:'image'})});
      await loadAll();
      flash('Gambar '+name+' diterapkan pada '+imageTarget+'.');
    } catch(e) { setError(e instanceof Error?e.message:'Gagal menerapkan gambar.'); }
    finally { setBusy(false); }
  }

  function openRecord(item?:RecordItem) {
    setEditingRecord(item?.id??null);
    setRecordForm(item?{title:item.title,category:item.category,description:item.description,status:item.status}:emptyRecord);
    setShowRecord(true);
  }
  async function saveRecord(e:React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try { await api('/api/records',{method:editingRecord?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(editingRecord?{...recordForm,id:editingRecord}:recordForm)}); setShowRecord(false); await loadAll(); flash('Data berhasil disimpan.'); }
    catch(e){setError(e instanceof Error?e.message:'Gagal menyimpan.');} finally{setBusy(false);}
  }
  async function deleteRecord(id:number) {
    if(!confirm('Hapus data ini secara permanen?'))return;
    try{await api('/api/records?id='+id,{method:'DELETE'});await loadAll();}catch(e){setError(e instanceof Error?e.message:'Gagal menghapus.');}
  }
  function openContent(item?:ContentItem) {
    setContentForm(item?{content_key:item.content_key,content_value:item.content_value,content_type:item.content_type}:emptyContent);
    setShowContent(true);
  }
  async function saveContent(e:React.FormEvent) {
    e.preventDefault();setBusy(true);
    try{await api('/api/content',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(contentForm)});setShowContent(false);await loadAll();flash('Konten website berhasil diperbarui.');}
    catch(e){setError(e instanceof Error?e.message:'Gagal menyimpan konten.');}finally{setBusy(false);}
  }
  async function deleteContent(key:string) {
    if(!confirm('Hapus pengaturan konten "'+key+'"?'))return;
    try{await api('/api/content?key='+encodeURIComponent(key),{method:'DELETE'});await loadAll();}catch(e){setError(e instanceof Error?e.message:'Gagal menghapus.');}
  }
  function openCampaign(item?:Campaign) {
    setEditingCampaign(item?.id??null);
    setCampaignForm(item?{...item,start_date:item.start_date||'',end_date:item.end_date||''}:emptyCampaign);
    setShowCampaign(true);
  }
  async function saveCampaign(e:React.FormEvent) {
    e.preventDefault();setBusy(true);
    try{await api('/api/campaigns',{method:editingCampaign?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(editingCampaign?{...campaignForm,id:editingCampaign}:campaignForm)});setShowCampaign(false);await loadAll();flash('Marketing campaign berhasil disimpan.');}
    catch(e){setError(e instanceof Error?e.message:'Gagal menyimpan kampanye.');}finally{setBusy(false);}
  }
  async function deleteCampaign(id:number) {
    if(!confirm('Hapus kampanye ini?'))return;
    try{await api('/api/campaigns?id='+id,{method:'DELETE'});await loadAll();}catch(e){setError(e instanceof Error?e.message:'Gagal menghapus kampanye.');}
  }
  async function copy(text:string) { try{await navigator.clipboard.writeText(text);flash('URL berhasil disalin.');}catch{setNotice(text);} }

  const nav = [
    {id:'overview',label:'Ringkasan',icon:Activity},
    {id:'records',label:'Kelola Data',icon:ClipboardList},
    {id:'content',label:'Konten Website',icon:Image},
    {id:'campaigns',label:'Marketing Campaign',icon:Megaphone},
    {id:'email',label:'Kelola Email',icon:Mail},
  ] as const;
  if(authChecking)return <div style={{minHeight:'100vh',display:'grid',placeItems:'center',background:'#f4f7fb',fontFamily:'Plus Jakarta Sans, sans-serif',color:'#16324f'}}>Memeriksa sesi administrator...</div>;
  if(!authenticated)return <div style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:20,background:'linear-gradient(135deg,#eef4fb,#f8fafc)',fontFamily:'Plus Jakarta Sans, sans-serif'}}><form onSubmit={doLogin} style={{width:'100%',maxWidth:430,background:'#fff',padding:36,borderRadius:22,boxShadow:'0 20px 60px rgba(15,40,70,.12)',border:'1px solid #e4ebf3'}}><div style={{width:76,height:76,borderRadius:16,display:'grid',placeItems:'center',background:'#fff',border:'1px solid #e4ebf3',padding:8,marginBottom:22}}><img src={RAN_LOGO_URL} alt="Logo PT Risvik Abadi Nugraha" style={{width:'100%',height:'100%',objectFit:'contain'}}/></div><div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:'#64748b'}}>PT RISVIK ABADI NUGRAHA</div><h1 style={{fontSize:26,fontWeight:800,color:'#102b46',margin:'8px 0'}}>Admin Panel</h1><p style={{fontSize:14,color:'#64748b',marginBottom:26}}>Masuk menggunakan email administrator yang telah terdaftar.</p><label style={{display:'block',fontSize:13,fontWeight:700,color:'#334155',marginBottom:7}}>Email Administrator</label><input type="email" required autoComplete="username" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} placeholder="nama@email.com" style={{width:'100%',padding:'13px 14px',border:'1px solid #cbd5e1',borderRadius:10,marginBottom:18,outlineColor:'#2563eb',boxSizing:'border-box'}}/><label style={{display:'block',fontSize:13,fontWeight:700,color:'#334155',marginBottom:7}}>Password</label><input type="password" required autoComplete="current-password" value={loginPassword} onChange={e=>setLoginPassword(e.target.value)} placeholder="Masukkan password" style={{width:'100%',padding:'13px 14px',border:'1px solid #cbd5e1',borderRadius:10,marginBottom:18,boxSizing:'border-box'}}/>{loginError&&<div style={{padding:12,background:'#fef2f2',color:'#b91c1c',borderRadius:9,fontSize:13,marginBottom:16}}>{loginError}</div>}<button disabled={loginBusy} style={{width:'100%',padding:14,border:0,borderRadius:10,background:'#123b63',color:'#fff',fontWeight:800,fontSize:14,cursor:'pointer',opacity:loginBusy ? 0.7 : 1}}>{loginBusy?'Memproses...':'Masuk ke Admin Panel'}</button><p style={{fontSize:12,color:'#94a3b8',marginTop:22,textAlign:'center'}}>Akses terbatas untuk email administrator terdaftar.</p></form></div>;
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><img src={RAN_LOGO_URL} alt="Logo PT Risvik Abadi Nugraha"/></div><div><b>RAN ADMIN</b><small>PT Risvik Abadi Nugraha</small></div></div>
      <div className="side-label">MENU UTAMA</div>
      {nav.map(n=><button key={n.id} className={'nav-item '+(tab===n.id?'selected':'')} onClick={()=>setTab(n.id)}><n.icon size={18}/><span>{n.label}</span></button>)}
      <div className="side-bottom"><div className="secure"><ShieldCheck size={18}/><span><b>Akses Terlindungi</b><small>4 akun admin terdaftar</small></span></div><button className="logout" onClick={()=>void doLogout()}><LogOut size={17}/> Keluar</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PANEL ADMINISTRATOR</span><h1>{tab==='overview'?'Ringkasan Dashboard':tab==='records'?'Kelola Data':' '+(tab==='content'?'Kelola Konten Website':tab==='email'?'Kelola Email':'Marketing Campaign')}</h1><p>Kelola website, materi promosi, dan administrasi PT Risvik Abadi Nugraha.</p></div><div className="user-pill"><div className="avatar">R</div><span><b>Administrator</b><small>{currentAdmin}</small></span></div></header>
      {error&&<div className="error">{error}</div>}{notice&&<div className="notice">{notice}</div>}
      {tab==='overview'&&<><section className="stats">
        <div className="stat-card"><span>Total Data</span><b>{items.length}</b><small><ClipboardList size={14}/> Catatan administrasi</small></div>
        <div className="stat-card"><span>Konten Website</span><b>{content.length}</b><small><Globe size={14}/> Pengaturan konten</small></div>
        <div className="stat-card"><span>Media Tersedia</span><b>{media.length+STATIC_MEDIA.length}</b><small><Image size={14}/> File gambar di Cloudflare R2</small></div>
        <div className="stat-card"><span>Kampanye Berjalan</span><b>{runningCampaigns}</b><small><Megaphone size={14}/> Dari {campaigns.length} kampanye</small></div>
      </section><section className="workspace"><div className="section-head"><div><h2>Akses Cepat</h2><p>Pilih modul yang ingin dikelola.</p></div><button className="refresh" onClick={()=>void loadAll()} disabled={busy}><RefreshCw size={15}/> Muat ulang</button></div><div className="quick-grid">
        <button onClick={()=>setTab('content')}><Image/><b>Konten Website</b><small>Ubah teks, gambar, dan media</small></button>
        <button onClick={()=>setTab('campaigns')}><Megaphone/><b>Marketing Campaign</b><small>Rencana promosi dan anggaran</small></button>
        <button onClick={()=>setTab('records')}><ClipboardList/><b>Kelola Data</b><small>Catatan administrasi</small></button>
      </div><div className="security-note"><ShieldCheck size={18}/><span>Panel ini dilindungi login internal, sesi aman, dan validasi email administrator pada setiap API.</span></div></section></>}
      {tab==='records'&&<section className="workspace">
        <div className="section-head"><div><h2>Daftar Data Administrasi</h2><p>Tambah, ubah, cari, dan hapus data internal.</p></div><button className="primary" onClick={()=>openRecord()}><Plus size={17}/> Tambah Data</button></div>
        <div className="toolbar"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama, kategori, atau keterangan..."/></div><button className="refresh" onClick={()=>void loadAll()} disabled={busy}>Muat ulang</button></div>
        <div className="table-wrap"><table><thead><tr><th>Nama Data</th><th>Kategori</th><th>Keterangan</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr></thead><tbody>{filtered.map(item=><tr key={item.id}><td><b>{item.title}</b><small className="mobile-cat">{item.category}</small></td><td>{item.category}</td><td className="desc">{item.description||'—'}</td><td><span className={item.status==='Aktif'?'status active':'status'}>{item.status}</span></td><td>{new Date(item.created_at).toLocaleDateString('id-ID')}</td><td><div className="actions"><button title="Edit" onClick={()=>openRecord(item)}><Pencil size={16}/></button><button title="Hapus" onClick={()=>void deleteRecord(item.id)}><Trash2 size={16}/></button></div></td></tr>)}{!filtered.length&&<tr><td colSpan={6} className="empty">{busy?'Memuat data...':'Belum ada data. Klik Tambah Data untuk mulai.'}</td></tr>}</tbody></table></div><div className="table-foot">Menampilkan {filtered.length} dari {items.length} data · {active} data aktif</div>
      </section>}
      {tab==='content'&&<><section className="workspace">
        <div className="section-head"><div><h2>Konten Website</h2><p>Ubah teks dan tautan gambar yang digunakan pada halaman publik. Gunakan kunci konten yang tersedia.</p></div><button className="primary" onClick={()=>openContent()}><Plus size={17}/> Tambah Konten</button></div>
        <div className="content-help"><b>Panduan kunci konten:</b> <code>hero.title</code>, <code>hero.description</code>, <code>hero.image</code>, <code>hero.tagline</code>, <code>about.title</code>, <code>about.description</code>, <code>catalog.title</code>, <code>catalog.description</code>, <code>facilities.title</code>, <code>facilities.description</code>. Untuk foto produk gunakan <code>product.image.ID_PRODUK</code>; foto fasilitas gunakan <code>facility.image.ID_FOTO</code>.</div>
        <div className="content-list">{content.map(item=><article className="content-row" key={item.content_key}><div className="content-kind">{item.content_type==='image'?<Image/>:<Globe/>}</div><div className="content-detail"><b>{item.content_key}</b><small>{item.content_type==='image'?'Gambar / URL media':item.content_type==='url'?'Tautan':'Teks'} · Diperbarui {new Date(item.updated_at+'Z').toLocaleString('id-ID')}</small><p>{item.content_value}</p>{item.content_type==='image'&&item.content_value&&<img className="content-thumb" src={item.content_value} alt={item.content_key}/>}</div><div className="actions"><button title="Edit" onClick={()=>openContent(item)}><Pencil size={16}/></button><button title="Hapus" onClick={()=>void deleteContent(item.content_key)}><Trash2 size={16}/></button></div></article>)}{!content.length&&<div className="empty">Belum ada konten yang diubah. Tambahkan kunci konten untuk mulai mengatur website.</div>}</div>
      </section><section className="workspace media-workspace"><div className="section-head"><div><h2>Media Library</h2><p>Gambar yang sudah tersedia di website ditampilkan di bawah. Pilih gambar untuk mengganti banner, foto fasilitas, atau gambar produk; unggahan baru tersimpan di Cloudflare R2.</p></div><label className="primary upload-button"><Upload size={17}/> Upload Gambar<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={async e=>{const input=e.currentTarget;const f=input.files?.[0];if(!f)return;setBusy(true);try{const url=await uploadImage(f);await copy(url);flash('Gambar diunggah. URL siap ditempel pada kolom konten gambar.');}catch(err){setError(err instanceof Error?err.message:'Upload gagal.');}finally{setBusy(false);input.value='';}}}/></label></div>
        <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap',marginTop:18,padding:14,background:'#f7f9fc',border:'1px solid #e6ebf1',borderRadius:10}}>
          <label style={{fontSize:12,fontWeight:700,color:'#34465d'}}>Terapkan gambar ke bagian website</label>
          <select value={imageTarget} onChange={e=>setImageTarget(e.target.value)} style={{minWidth:260,maxWidth:'100%',padding:'9px 11px',border:'1px solid #d8e0e9',borderRadius:8,background:'#fff',color:'#20364f',fontSize:12}}>
            {IMAGE_TARGETS.map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </select>
          <small style={{color:'#718096'}}>Pilih tujuan, lalu tekan “Gunakan gambar” pada gambar yang diinginkan.</small>
        </div>
        <div className="media-grid">
          {STATIC_MEDIA.map(file=><div className="media-card" key={file.key}><img src={file.url} alt={file.name}/><div><b title={file.name}>{file.name}</b><small>Gambar website · /assets/ran/{file.key}</small><div className="media-actions"><button onClick={()=>void copy(file.url)}><Copy size={14}/> Salin URL</button><button onClick={()=>void applyImage(file.url,file.name)} disabled={busy}><Image size={14}/> Gunakan gambar</button></div></div></div>)}
          {media.map(file=><div className="media-card" key={file.key}><img src={mediaUrl(file.key)} alt={file.key}/><div><b title={file.key}>{file.key.split('/').pop()}</b><small>{formatBytes(file.size)} · {file.contentType} · Upload admin</small><div className="media-actions"><button onClick={()=>void copy(mediaUrl(file.key))}><Copy size={14}/> Salin URL</button><button onClick={()=>void applyImage(mediaUrl(file.key),file.key.split('/').pop()||'gambar')} disabled={busy}><Image size={14}/> Gunakan gambar</button><button className="danger-link" onClick={async()=>{if(!confirm('Hapus gambar ini dari penyimpanan?'))return;try{await api('/api/media?key='+encodeURIComponent(file.key),{method:'DELETE'});await loadMedia();}catch(err){setError(err instanceof Error?err.message:'Gagal menghapus media.');}}}><Trash2 size={14}/></button></div></div></div>)}
          {!STATIC_MEDIA.length&&!media.length&&<div className="empty">Belum ada gambar.</div>}
        </div>
      </section></>}
      {tab==='email'&&<section className="workspace">
        <div className="section-head"><div><h2>Kelola Email Perusahaan</h2><p>Inbox dan pengiriman email untuk alamat resmi PT Risvik Abadi Nugraha.</p></div><button className="primary" disabled={currentAdmin==='risvikabadinugraha@gmail.com'||!currentAdmin.endsWith('@risvikabadinugraha.com')} onClick={()=>{setMailFrom(currentAdmin);setMailCompose(true);setSelectedMail(null);}}><Mail size={16}/> Tulis Email</button></div>
        <div className="toolbar" style={{flexWrap:'wrap'}}><div style={{padding:'10px 14px',border:'1px solid #d8e0e9',borderRadius:9,background:'#f8fafc',color:'#183653',fontWeight:800}}><Mail size={15} style={{display:'inline',verticalAlign:'middle',marginRight:8}}/>{currentAdmin==='risvikabadinugraha@gmail.com'?'OWNER · SEMUA INBOX':currentAdmin}</div><button className="refresh" onClick={()=>void loadMail()} disabled={mailLoading||(currentAdmin!=='risvikabadinugraha@gmail.com'&&!currentAdmin.endsWith('@risvikabadinugraha.com'))}><RefreshCw size={15}/> Muat ulang</button></div>
        <div className="campaign-summary"><div><span>Alamat email</span><b style={{fontSize:15}}>{currentAdmin==='risvikabadinugraha@gmail.com'?'Semua mailbox':mailbox}</b></div><div><span>Pesan inbox</span><b>{mailMessages.filter(x=>x.folder==='inbox').length}</b></div><div><span>Pesan terkirim</span><b>{mailMessages.filter(x=>x.folder==='sent').length}</b></div></div>
        <div style={{display:'grid',gridTemplateColumns:'minmax(260px, .9fr) minmax(0,1.5fr)',gap:16,marginTop:18}}>
          <div style={{border:'1px solid #e5eaf0',borderRadius:12,overflow:'hidden',background:'#fff',minHeight:260}}><div style={{padding:14,borderBottom:'1px solid #e5eaf0'}}><div style={{fontWeight:800,color:'#183653',marginBottom:10}}>{currentAdmin==='risvikabadinugraha@gmail.com'?'Semua Email Masuk':'Inbox Email'}</div><input aria-label="Cari email" placeholder="Cari pengirim, subjek, atau alamat..." value={mailSearch} onChange={e=>setMailSearch(e.target.value)} style={{width:'100%',padding:'9px 10px',border:'1px solid #dfe6ee',borderRadius:8,fontSize:12,marginBottom:9}}/><select aria-label="Filter folder email" value={mailFilter} onChange={e=>setMailFilter(e.target.value as 'inbox'|'sent'|'all')} style={{width:'100%',padding:'9px 10px',border:'1px solid #dfe6ee',borderRadius:8,fontSize:12,background:'#fff'}}><option value="inbox">Email Masuk</option><option value="sent">Email Terkirim</option><option value="all">Semua Email</option></select></div>
            {mailLoading?<div className="empty">Memuat email...</div>:visibleMailMessages.length===0?<div className="empty">{mailMessages.length===0?'Belum ada email yang tersimpan.':'Tidak ada email yang cocok dengan pencarian atau filter.'}</div>:visibleMailMessages.map(m=><button key={m.id} onClick={()=>void openMail(m.id)} style={{display:'block',width:'100%',textAlign:'left',padding:14,border:0,borderBottom:'1px solid #edf1f5',background:selectedMail?.id===m.id?'#eff6ff':'#fff',cursor:'pointer',color:'#1f3348'}}><div style={{display:'flex',justifyContent:'space-between',gap:8}}><b style={{fontSize:13,overflowWrap:'anywhere'}}>{m.folder==='sent'?'Kepada: '+m.recipient:m.sender}</b>{currentAdmin==='risvikabadinugraha@gmail.com'&&<small style={{display:'block',color:'#2563eb',marginTop:3}}>{m.mailbox}</small>}<small style={{color:'#7b8794'}}>{m.folder==='sent'?'Terkirim':'Masuk'}</small></div><div style={{fontSize:13,fontWeight:m.is_read?500:800,marginTop:6}}>{m.subject||'(Tanpa subjek)'}</div><small style={{color:'#7b8794'}}>{m.received_at?new Date(m.received_at+'Z').toLocaleString('id-ID'):'—'}</small></button>)}
          </div>
          <div style={{border:'1px solid #e5eaf0',borderRadius:12,background:'#fff',padding:18,minHeight:260}}>{selectedMail?<><div style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}><div><h3 style={{margin:'0 0 10px',color:'#173654'}}>{selectedMail.subject||'(Tanpa subjek)'}</h3><div style={{fontSize:12,color:'#64748b'}}>Dari: {selectedMail.sender}</div><div style={{fontSize:12,color:'#64748b'}}>Kepada: {selectedMail.recipient}</div></div><button className="refresh" onClick={()=>{setMailFrom(currentAdmin);setMailTo(selectedMail.sender);setMailSubject('Re: '+(selectedMail.subject||''));setMailBody('');setMailCompose(true);}}>Balas</button></div><div style={{marginTop:18,padding:12,background:'#f8fafc',borderRadius:9,maxHeight:560,overflow:'auto'}}>
          {selectedMail.body_html?<iframe title="Isi email HTML" sandbox="" srcDoc={String(selectedMail.body_html).replace(/cid:([^"'\\s>]+)/gi,(match,cid)=>{const part=Array.isArray(selectedMail.attachments)?selectedMail.attachments.find((a:any)=>String(a.contentId||'').replace(/[<>]/g,'')===String(cid).replace(/[<>]/g,'')):null;return part?('/api/mail?id='+encodeURIComponent(selectedMail.id)+'&attachment='+part.index):match;})} style={{display:'block',width:'100%',minHeight:360,border:0,background:'#fff',borderRadius:8}}/>:selectedMail.body_text&&/<(html|body|div|p|table|img|span)[\\s>]/i.test(selectedMail.body_text)?<iframe title="Isi email" sandbox="" srcDoc={selectedMail.body_text} style={{display:'block',width:'100%',minHeight:360,border:0,background:'#fff',borderRadius:8}}/>:selectedMail.body_text?<pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',fontFamily:'inherit',fontSize:13,color:'#334155',margin:0}}>{selectedMail.body_text}</pre>:<pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',fontFamily:'inherit',fontSize:12,color:'#334155',margin:0}}>{mailRaw||'Konten email tidak tersedia.'}</pre>}
        </div>
        {Array.isArray((selectedMail as any).attachments)&&((selectedMail as any).attachments.length>0)&&<div style={{marginTop:16,border:'1px solid #e5eaf0',borderRadius:10,padding:14}}>
          <h4 style={{margin:'0 0 12px',color:'#173654'}}>Lampiran ({(selectedMail as any).attachments.length})</h4>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))',gap:12}}>
          {(selectedMail as any).attachments.map((a:any)=><div key={a.index} style={{border:'1px solid #e5eaf0',borderRadius:8,padding:9,background:'#fff',minWidth:0}}>
            {String(a.contentType||'').startsWith('image/')?<a href={'/api/mail?id='+encodeURIComponent(selectedMail.id)+'&attachment='+a.index} target="_blank" rel="noreferrer"><img src={'/api/mail?id='+encodeURIComponent(selectedMail.id)+'&attachment='+a.index} alt={a.filename} style={{width:'100%',height:120,objectFit:'contain',background:'#f8fafc',borderRadius:6}}/></a>:<div style={{height:120,display:'grid',placeItems:'center',background:'#f8fafc',borderRadius:6,color:'#64748b',fontSize:12}}> <span>FILE</span></div>}
            <div title={a.filename} style={{fontSize:12,fontWeight:700,overflowWrap:'anywhere',margin:'8px 0 4px'}}>{a.filename}</div>
            <small style={{color:'#64748b'}}>{Math.max(1,Math.round((a.size||0)/1024))} KB</small>
            <div><a href={'/api/mail?id='+encodeURIComponent(selectedMail.id)+'&attachment='+a.index} style={{display:'inline-block',marginTop:8,color:'#1d4ed8',fontSize:12,fontWeight:700}}> {String(a.contentType||'').startsWith('image/')?'Buka gambar':'Download file'} </a></div>
          </div>)}
          </div>
        </div>}</>:<div className="empty">Pilih email di sebelah kiri untuk membaca pesan.</div>}</div>
        </div>
        <div className="content-help" style={{marginTop:16}}>{currentAdmin==='risvikabadinugraha@gmail.com'?<>Akun Owner memiliki akses pemantauan ke seluruh inbox Support, Marketing, dan Andra, termasuk membaca detail email dan riwayat pesan. Pengiriman tetap harus dilakukan dari akun mailbox masing-masing; Owner tidak dapat menyamar sebagai pengirim admin lain. Hak akses Owner diperiksa kembali oleh Worker di sisi server.</>:<>Kotak surat ini khusus untuk {currentAdmin}. Admin lain tidak dapat melihat atau mengirim menggunakan alamat ini. Email masuk disimpan di Cloudflare R2 dan metadata inbox di D1. Pengiriman memakai Cloudflare Email Sending. Paket akun saat ini membatasi pengiriman ke alamat penerima yang sudah diverifikasi; kuota 200 email per hari.</>}</div>
      </section>}
      {tab==='campaigns'&&<section className="workspace">
        <div className="section-head"><div><h2>Marketing Campaign</h2><p>Rencanakan promosi produk, pengadaan instansi, dan pengenalan merek PT RAN.</p></div><button className="primary" onClick={()=>openCampaign()}><Plus size={17}/> Buat Campaign</button></div>
        <div className="campaign-summary"><div><span>Total Campaign</span><b>{campaigns.length}</b></div><div><span>Berjalan</span><b>{runningCampaigns}</b></div><div><span>Total Anggaran</span><b>Rp {campaigns.reduce((n,c)=>n+(Number(c.budget)||0),0).toLocaleString('id-ID')}</b></div></div>
        <div className="campaign-grid">{campaigns.map(c=><article className="campaign-card" key={c.id}>{c.asset_url?<img src={c.asset_url} alt={c.name}/>:<div className="campaign-placeholder"><Megaphone size={28}/></div>}<div className="campaign-body"><div className="campaign-top"><span className={'status '+(c.status==='Berjalan'?'active':'')}>{c.status}</span><span className="campaign-budget">Rp {Number(c.budget||0).toLocaleString('id-ID')}</span></div><h3>{c.name}</h3><p>{c.objective||'Belum ada tujuan kampanye.'}</p><div className="channel-list">{(c.channels||[]).map(ch=><span key={ch}>{ch}</span>)}</div><div className="campaign-dates"><CalendarDays size={14}/>{c.start_date||'Belum dijadwalkan'} {c.end_date?'— '+c.end_date:''}</div><div className="campaign-actions"><button onClick={()=>openCampaign(c)}><Pencil size={15}/> Edit</button><button onClick={()=>void deleteCampaign(c.id)}><Trash2 size={15}/> Hapus</button></div></div></article>)}{!campaigns.length&&<div className="empty">Belum ada campaign. Buat campaign pertama untuk mulai menyusun promosi.</div>}</div>
      </section>}
      <footer>© {new Date().getFullYear()} PT Risvik Abadi Nugraha · Sistem Administrasi Internal</footer>
    </main>
    {mailCompose&&<div className="modal-backdrop"><form className="modal" onSubmit={sendMail}><div className="modal-head"><div><span className="eyebrow">CLOUDFLARE EMAIL</span><h2>Tulis Email</h2></div><button type="button" className="icon-btn" onClick={()=>setMailCompose(false)}><X/></button></div><label>Dari<input value={currentAdmin} readOnly /></label><label>Kepada<input type="email" required value={mailTo} onChange={e=>setMailTo(e.target.value)} placeholder="penerima@email.com"/></label><label>Subjek<input required value={mailSubject} onChange={e=>setMailSubject(e.target.value)}/></label><label>Isi Email<textarea required rows={8} value={mailBody} onChange={e=>setMailBody(e.target.value)} placeholder="Tulis isi email..."/></label><div className="content-help">Pengiriman saat ini hanya dapat dilakukan ke alamat penerima yang sudah diverifikasi di Cloudflare.</div><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setMailCompose(false)}>Batal</button><button className="primary" disabled={mailSendBusy}><Mail size={16}/>{mailSendBusy?'Mengirim...':'Kirim Email'}</button></div></form></div>}
    {showRecord&&<div className="modal-backdrop"><form className="modal" onSubmit={saveRecord}><div className="modal-head"><div><span className="eyebrow">ADMINISTRASI</span><h2>{editingRecord?'Ubah Data':'Tambah Data Baru'}</h2></div><button type="button" className="icon-btn" onClick={()=>setShowRecord(false)}><X/></button></div><label>Nama Data<input required maxLength={140} value={recordForm.title} onChange={e=>setRecordForm({...recordForm,title:e.target.value})}/></label><label>Kategori<select value={recordForm.category} onChange={e=>setRecordForm({...recordForm,category:e.target.value})}>{['Umum','Perusahaan','Produk','Dokumen','Operasional','Keuangan','Kontak'].map(x=><option key={x}>{x}</option>)}</select></label><label>Keterangan<textarea rows={4} value={recordForm.description} onChange={e=>setRecordForm({...recordForm,description:e.target.value})}/></label><label>Status<select value={recordForm.status} onChange={e=>setRecordForm({...recordForm,status:e.target.value})}><option>Aktif</option><option>Arsip</option><option>Nonaktif</option></select></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowRecord(false)}>Batal</button><button className="primary" disabled={busy}><Save size={16}/> Simpan</button></div></form></div>}
    {showContent&&<div className="modal-backdrop"><form className="modal" onSubmit={saveContent}><div className="modal-head"><div><span className="eyebrow">CONTENT MANAGEMENT</span><h2>Atur Konten Website</h2></div><button type="button" className="icon-btn" onClick={()=>setShowContent(false)}><X/></button></div><label>Kunci Konten<input list="content-key-presets" required maxLength={120} pattern="[a-zA-Z0-9._-]+" value={contentForm.content_key} onChange={e=>setContentForm({...contentForm,content_key:e.target.value})} placeholder="Pilih atau ketik kunci konten"/><datalist id="content-key-presets"><option value="hero.title"/><option value="hero.description"/><option value="hero.image"/><option value="hero.tagline"/><option value="about.title"/><option value="about.description"/><option value="catalog.title"/><option value="catalog.description"/><option value="facilities.title"/><option value="facilities.description"/><option value="product.image.ransel-taktis-polri"/><option value="product.image.paket-tas-dinas-polri"/><option value="product.image.ransel-lapangan-tni"/><option value="product.image.ransel-loreng-ergonomis"/><option value="product.image.duffel-kantong-tidur"/><option value="product.image.duffel-operasional-horizontal"/><option value="product.image.paket-tas-pendidikan"/><option value="product.image.draghim-tkdn"/><option value="product.image.kopelrim-taktis-hitam"/><option value="product.image.kopelrim-putih-provost"/><option value="product.image.pouch-magazen-modular"/><option value="product.image.veples-lapangan-tni"/><option value="product.image.selimut-handuk-dinas"/><option value="facility.image.facade"/><option value="facility.image.sewing-line"/><option value="facility.image.machinery"/><option value="facility.image.warehouse"/><option value="facility.image.meeting-room"/></datalist></label><label>Jenis Konten<select value={contentForm.content_type} onChange={e=>setContentForm({...contentForm,content_type:e.target.value as any})}><option value="text">Teks</option><option value="image">Gambar</option><option value="url">URL / Tautan</option></select></label>{contentForm.content_type==='image'&&<label>Upload Gambar<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;setBusy(true);try{const url=await uploadImage(f);setContentForm(x=>({...x,content_value:url}));}catch(err){setError(err instanceof Error?err.message:'Upload gagal.');}finally{setBusy(false);e.currentTarget.value='';}}}/></label>}<label>Isi Konten{contentForm.content_type==='text'?<textarea rows={5} required value={contentForm.content_value} onChange={e=>setContentForm({...contentForm,content_value:e.target.value})}/>:<input required value={contentForm.content_value} onChange={e=>setContentForm({...contentForm,content_value:e.target.value})} placeholder="URL gambar / tautan"/>}</label>{contentForm.content_type==='image'&&contentForm.content_value&&<img className="modal-preview" src={contentForm.content_value} alt="Pratinjau gambar"/>}<div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowContent(false)}>Batal</button><button className="primary" disabled={busy}><Save size={16}/> Simpan Konten</button></div></form></div>}
    {showCampaign&&<div className="modal-backdrop"><form className="modal wide-modal" onSubmit={saveCampaign}><div className="modal-head"><div><span className="eyebrow">MARKETING PLANNER</span><h2>{editingCampaign?'Edit Campaign':'Buat Marketing Campaign'}</h2></div><button type="button" className="icon-btn" onClick={()=>setShowCampaign(false)}><X/></button></div><label>Nama Campaign<input required maxLength={160} value={campaignForm.name} onChange={e=>setCampaignForm({...campaignForm,name:e.target.value})} placeholder="Contoh: Promosi Pengadaan Tas Dinas 2027"/></label><label>Tujuan Campaign<textarea rows={2} value={campaignForm.objective} onChange={e=>setCampaignForm({...campaignForm,objective:e.target.value})} placeholder="Target utama dan pesan promosi..."/></label><label>Target Audiens<input value={campaignForm.audience} onChange={e=>setCampaignForm({...campaignForm,audience:e.target.value})} placeholder="Instansi pemerintah, TNI/Polri, perusahaan, distributor..."/></label><div className="field-label">Kanal Promosi</div><div className="channel-checks">{CHANNELS.map(ch=><label key={ch}><input type="checkbox" checked={campaignForm.channels.includes(ch)} onChange={e=>setCampaignForm(x=>({...x,channels:e.target.checked?[...x.channels,ch]:x.channels.filter(v=>v!==ch)}))}/>{ch}</label>)}</div><label>Caption / Materi Promosi<textarea rows={5} value={campaignForm.caption} onChange={e=>setCampaignForm({...campaignForm,caption:e.target.value})} placeholder="Tulis caption promosi atau pesan kampanye..."/></label><label>Gambar Campaign (opsional)<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;setBusy(true);try{const url=await uploadImage(f);setCampaignForm(x=>({...x,asset_url:url}));}catch(err){setError(err instanceof Error?err.message:'Upload gagal.');}finally{setBusy(false);e.currentTarget.value='';}}}/></label>{campaignForm.asset_url&&<img className="modal-preview" src={campaignForm.asset_url} alt="Materi campaign"/>}<label>Anggaran (Rupiah)<input type="number" min="0" step="1000" value={campaignForm.budget} onChange={e=>setCampaignForm({...campaignForm,budget:Number(e.target.value)})}/></label><div className="two-fields"><label>Tanggal Mulai<input type="date" value={campaignForm.start_date} onChange={e=>setCampaignForm({...campaignForm,start_date:e.target.value})}/></label><label>Tanggal Selesai<input type="date" value={campaignForm.end_date} onChange={e=>setCampaignForm({...campaignForm,end_date:e.target.value})}/></label></div><label>Status Campaign<select value={campaignForm.status} onChange={e=>setCampaignForm({...campaignForm,status:e.target.value})}>{['Draft','Terjadwal','Berjalan','Selesai','Dibatalkan'].map(x=><option key={x}>{x}</option>)}</select></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowCampaign(false)}>Batal</button><button className="primary" disabled={busy}><Save size={16}/> Simpan Campaign</button></div></form></div>}
  </div>;
}

import { useEffect, useMemo, useState } from 'react';
import { Activity, Archive, Building2, ClipboardList, FilePlus2, LogOut, Pencil, Plus, Search, ShieldCheck, Trash2, X } from 'lucide-react';

type RecordItem = { id: number; title: string; category: string; description: string; status: string; created_at: string };
const emptyForm = { title: '', category: 'Umum', description: '', status: 'Aktif' };

export default function AdminApp() {
  const [items, setItems] = useState<RecordItem[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/records', { credentials: 'same-origin' });
      if (res.status === 401 || res.status === 403) throw new Error('Sesi admin tidak valid. Silakan login melalui Cloudflare Access.');
      if (!res.ok) throw new Error('Data belum dapat dimuat.');
      const data = await res.json();
      setItems(data.records || []);
    } catch (e) { setError(e instanceof Error ? e.message : 'Terjadi kesalahan.'); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => items.filter(x => [x.title, x.category, x.description, x.status].join(' ').toLowerCase().includes(query.toLowerCase())), [items, query]);
  const active = items.filter(x => x.status === 'Aktif').length;

  function startNew() { setEditing(null); setForm(emptyForm); setShowForm(true); }
  function startEdit(item: RecordItem) { setEditing(item.id); setForm({ title: item.title, category: item.category, description: item.description, status: item.status }); setShowForm(true); }

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const res = await fetch('/api/records', { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(editing ? { ...form, id: editing } : form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan data.');
      setShowForm(false); setForm(emptyForm); setEditing(null); await load();
    } catch (e) { setError(e instanceof Error ? e.message : 'Gagal menyimpan data.'); }
    finally { setBusy(false); }
  }
  async function remove(id: number) {
    if (!confirm('Hapus data ini secara permanen?')) return;
    setBusy(true);
    try {
      const res = await fetch('/api/records?id=' + id, { method: 'DELETE', credentials: 'same-origin' });
      if (!res.ok) throw new Error('Gagal menghapus data.');
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : 'Gagal menghapus data.'); }
    finally { setBusy(false); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Building2 size={22}/></div><div><b>RAN ADMIN</b><small>PT. Risvik Abadi Nugraha</small></div></div>
      <div className="side-label">MENU UTAMA</div>
      <div className="nav-item selected"><ClipboardList size={18}/> Kelola Data</div>
      <div className="nav-item"><Archive size={18}/> Arsip Data</div>
      <div className="side-bottom"><div className="secure"><ShieldCheck size={18}/><span><b>Akses Terlindungi</b><small>Admin tunggal terverifikasi</small></span></div><a className="logout" href="/cdn-cgi/access/logout"><LogOut size={17}/> Keluar</a></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PANEL ADMINISTRATOR</span><h1>Kelola Data Perusahaan</h1><p>Kelola, perbarui, dan pantau catatan administrasi perusahaan.</p></div><div className="user-pill"><div className="avatar">R</div><span><b>Administrator</b><small>rivsikabadinugraha@gmail.com</small></span></div></header>
      <section className="stats">
        <div className="stat-card"><span>Total Data</span><b>{items.length}</b><small><ClipboardList size={14}/> Seluruh catatan tersimpan</small></div>
        <div className="stat-card"><span>Data Aktif</span><b>{active}</b><small><Activity size={14}/> Status aktif</small></div>
        <div className="stat-card"><span>Hak Akses</span><b>1 Admin</b><small><ShieldCheck size={14}/> Email terdaftar saja</small></div>
      </section>
      <section className="workspace">
        <div className="section-head"><div><h2>Daftar Data</h2><p>Tambah dan kelola data internal perusahaan.</p></div><button className="primary" onClick={startNew}><Plus size={17}/> Tambah Data</button></div>
        {error && <div className="error">{error}</div>}
        <div className="toolbar"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama, kategori, atau keterangan..."/></div><button className="refresh" onClick={()=>void load()} disabled={busy}>Muat ulang</button></div>
        <div className="table-wrap"><table><thead><tr><th>Nama Data</th><th>Kategori</th><th>Keterangan</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr></thead><tbody>
          {filtered.map(item=><tr key={item.id}><td><b>{item.title}</b><small className="mobile-cat">{item.category}</small></td><td>{item.category}</td><td className="desc">{item.description || '—'}</td><td><span className={item.status==='Aktif'?'status active':'status'}>{item.status}</span></td><td>{new Date(item.created_at).toLocaleDateString('id-ID')}</td><td><div className="actions"><button title="Edit" onClick={()=>startEdit(item)}><Pencil size={16}/></button><button title="Hapus" onClick={()=>void remove(item.id)}><Trash2 size={16}/></button></div></td></tr>)}
          {!filtered.length && <tr><td colSpan={6} className="empty">{busy?'Memuat data...':'Belum ada data. Klik “Tambah Data” untuk mulai.'}</td></tr>}
        </tbody></table></div>
        <div className="table-foot">Menampilkan {filtered.length} dari {items.length} data</div>
      </section>
      <footer>© {new Date().getFullYear()} PT. Risvik Abadi Nugraha · Sistem Administrasi Internal</footer>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="modal" onSubmit={save}><div className="modal-head"><div><span className="eyebrow">FORMULIR ADMIN</span><h2>{editing?'Ubah Data':'Tambah Data Baru'}</h2></div><button type="button" className="icon-btn" onClick={()=>setShowForm(false)}><X/></button></div><label>Nama Data<input required maxLength={140} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Masukkan nama data"/></label><label>Kategori<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Umum</option><option>Perusahaan</option><option>Produk</option><option>Dokumen</option><option>Operasional</option><option>Keuangan</option><option>Kontak</option></select></label><label>Keterangan<textarea rows={4} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Keterangan tambahan..."/></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Aktif</option><option>Arsip</option><option>Nonaktif</option></select></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Batal</button><button className="primary" disabled={busy}><FilePlus2 size={17}/>{busy?'Menyimpan...':'Simpan Data'}</button></div></form></div>}
  </div>;
}

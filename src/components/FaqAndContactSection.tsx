import {useState, useEffect, type FormEvent} from 'react';
import {
  ChevronDown,
  MessageSquare,
  Mail,
  Phone,
  CheckCircle2,
  Send,
  Copy,
  Check,
} from 'lucide-react';
import {COMPANY_INFO, FAQ_ITEMS} from '../data/companyData';

interface FaqAndContactSectionProps {
  preselectedProduct: string;
  preselectedCategory: string;
}

interface QuoteFormState {
  fullName: string;
  organization: string;
  contactPhone: string;
  category: string;
  productDetail: string;
  quantity: string;
  needsSample: boolean;
  needsDesign: boolean;
  notes: string;
}

export function FaqAndContactSection({
  preselectedProduct,
  preselectedCategory,
}: FaqAndContactSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    organization: '',
    contactPhone: '',
    category: 'Tas TNI & Polri',
    productDetail: '',
    quantity: '',
    needsSample: true,
    needsDesign: false,
    notes: '',
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProduct || preselectedCategory) {
      setForm((prev) => ({
        ...prev,
        category: preselectedCategory || prev.category,
        productDetail: preselectedProduct || prev.productDetail,
      }));
      setSubmittedSummary(null);
      setErrorMsg(null);
    }
  }, [preselectedProduct, preselectedCategory]);

  const buildSummaryText = (state: QuoteFormState) => {
    const lines = [
      `Halo ${COMPANY_INFO.name}, saya ingin mengajukan permintaan penawaran:`,
      `- Nama: ${state.fullName.trim()}`,
      `- Instansi/Perusahaan: ${state.organization.trim()}`,
      `- Kontak/WhatsApp: ${state.contactPhone.trim()}`,
      `- Kategori: ${state.category}`,
      state.productDetail.trim() ? `- Produk: ${state.productDetail.trim()}` : '',
      state.quantity.trim() ? `- Perkiraan Jumlah: ${state.quantity.trim()} pcs` : '',
      `- Kebutuhan Tambahan: ${
        [
          state.needsSample ? 'Pembuatan Sampel Pra-Produksi' : '',
          state.needsDesign ? 'Bantuan Tim Desain' : '',
        ]
          .filter(Boolean)
          .join(', ') || 'Langsung Produksi'
      }`,
      state.notes.trim() ? `- Catatan: ${state.notes.trim()}` : '',
    ];
    return lines.filter(Boolean).join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.fullName.trim().length < 2) {
      setErrorMsg('Mohon isi nama lengkap Anda.');
      return;
    }
    if (form.organization.trim().length < 2) {
      setErrorMsg('Mohon cantumkan nama instansi, satuan, atau perusahaan.');
      return;
    }
    const cleanPhone = form.contactPhone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      setErrorMsg('Mohon masukkan nomor WhatsApp atau telepon yang aktif (min. 9 digit).');
      return;
    }

    const summary = buildSummaryText(form);
    setSubmittedSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored quietly
    }
  };

  const primaryWaHref = submittedSummary
    ? `https://wa.me/${COMPANY_INFO.phones[0].wa}?text=${encodeURIComponent(submittedSummary)}`
    : `https://wa.me/${COMPANY_INFO.phones[0].wa}`;

  const mailtoHref = submittedSummary
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Permintaan Penawaran - ${form.organization.trim()}`,
      )}&body=${encodeURIComponent(submittedSummary)}`
    : `mailto:${COMPANY_INFO.email}`;

  return (
    <section id="faq" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Pertanyaan Umum (FAQ)
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#091526]">
              Informasi Pemesanan &amp; Produksi
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Ketentuan mengenai jumlah pesanan minimum, pembuatan sampel, bantuan desain, dan
              pengiriman ke seluruh Indonesia.
            </p>

            <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#F7F8FA]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-[#091526] transition-colors hover:bg-slate-100/70"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180 text-[#B45309]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-lg border border-slate-200 bg-[#091526] p-6 text-white">
              <p className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
                Kontak Langsung Pabrik
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.wa}
                    href={`https://wa.me/${phone.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 transition-colors hover:border-amber-400/50 hover:bg-white/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-amber-400" />
                      <span className="tabular-nums font-semibold">{phone.display}</span>
                    </span>
                    <span className="text-xs text-slate-400">{phone.label}</span>
                  </a>
                ))}

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2.5 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 transition-colors hover:border-amber-400/50 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div id="kontak" className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Permintaan Penawaran (RFQ)
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#091526] sm:text-3xl">
                Ajukan Kebutuhan Pengadaan atau Pesanan Kustom
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Lengkapi spesifikasi singkat di bawah ini untuk langsung terhubung ke tim WhatsApp
                atau email resmi PT. RAN (respon kurang dari 5 menit di jam kerja).
              </p>

              {submittedSummary ? (
                <div className="mt-6 rounded-lg border border-emerald-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <h3 className="font-display text-lg font-bold">
                      Ringkasan Penawaran Siap Dikirim
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    Klik salah satu saluran resmi di bawah ini untuk meneruskan draf pengadaan Anda
                    langsung ke tim PT. Risvik Abadi Nugraha:
                  </p>

                  <pre className="mt-4 overflow-x-auto rounded-md border border-slate-200 bg-[#F7F8FA] p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-800">
                    {submittedSummary}
                  </pre>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={primaryWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#0F2744] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#18365C]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Kirim via WhatsApp (0813-2239-5190)
                    </a>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <Mail className="h-4 w-4 text-[#B45309]" />
                      Kirim via Email
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Salin Draf
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="mt-5 text-xs font-semibold text-[#0F2744] underline underline-offset-4 hover:text-[#B45309]"
                  >
                    Ubah Detail Permintaan
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-name"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Nama Pemesan *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((f) => ({...f, fullName: e.target.value}))}
                        placeholder="Contoh: Budi Santoso"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-org"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Instansi / Kesatuan / Perusahaan *
                      </label>
                      <input
                        id="rfq-org"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm((f) => ({...f, organization: e.target.value}))}
                        placeholder="Contoh: Pusdik / Instansi / PT"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-phone"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Nomor WhatsApp / Telepon *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={form.contactPhone}
                        onChange={(e) => setForm((f) => ({...f, contactPhone: e.target.value}))}
                        placeholder="08xx-xxxx-xxxx"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-qty"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Perkiraan Jumlah (Unit / Paket)
                      </label>
                      <input
                        id="rfq-qty"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => setForm((f) => ({...f, quantity: e.target.value}))}
                        placeholder="Contoh: 150 pcs"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-category"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Kategori Produk
                      </label>
                      <select
                        id="rfq-category"
                        value={form.category}
                        onChange={(e) => setForm((f) => ({...f, category: e.target.value}))}
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F2744] focus:outline-none"
                      >
                        <option value="Tas TNI & Polri">Tas TNI &amp; Polri</option>
                        <option value="Kopelrim & Draghim">Kopelrim &amp; Draghim</option>
                        <option value="Perlengkapan & Aksesoris">
                          Perlengkapan &amp; Aksesoris
                        </option>
                        <option value="Tas Seminar / Diklat Kustom">
                          Tas Seminar / Diklat Kustom
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-product"
                        className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                      >
                        Nama Model / Spesifikasi Singkat
                      </label>
                      <input
                        id="rfq-product"
                        type="text"
                        value={form.productDetail}
                        onChange={(e) => setForm((f) => ({...f, productDetail: e.target.value}))}
                        placeholder="Contoh: Draghim H-Harness TKDN"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-1">
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={form.needsSample}
                        onChange={(e) => setForm((f) => ({...f, needsSample: e.target.checked}))}
                        className="h-4 w-4 rounded border-slate-300 text-[#0F2744] focus:ring-[#0F2744]"
                      />
                      Butuh sampel pra-produksi massal
                    </label>

                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={form.needsDesign}
                        onChange={(e) => setForm((f) => ({...f, needsDesign: e.target.checked}))}
                        className="h-4 w-4 rounded border-slate-300 text-[#0F2744] focus:ring-[#0F2744]"
                      />
                      Memerlukan bantuan visualisasi tim desain
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-notes"
                      className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
                    >
                      Catatan Tambahan (Emblem, Warna, Lokasi Pengiriman)
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({...f, notes: e.target.value}))}
                      placeholder="Tuliskan logo bordir/emboss, warna matra, atau target jadwal pengiriman..."
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F2744] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18365C] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Buat Draf Penawaran Resmi
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

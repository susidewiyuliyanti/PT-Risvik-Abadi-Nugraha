import {ArrowRight, ShieldCheck, MessageCircle} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import {useSiteContent} from '../context/SiteContentContext';

const PROOF_METRICS = [
  {
    label: 'Pengalaman Manufaktur',
    value: 'Sejak 2005',
    sub: 'Produksi langsung di Cangkuang, Kab. Bandung',
  },
  {
    label: 'Standar Mutu Internasional',
    value: 'ISO 9001:2015',
    sub: 'Sistem Manajemen Mutu Terakreditasi',
  },
  {
    label: 'Kandungan Lokal Resmi',
    value: 'TKDN 60,67%',
    sub: 'Kemenperin RI · Draghim / Sabuk Dada',
  },
  {
    label: 'Skema Pengadaan Instansi',
    value: 'DP 50% & Sampel',
    sub: 'Gratis ongkir Jabodetabek (S&K berlaku)',
  },
];

export function HeroSection() {
  const cms = useSiteContent();
  const heroTitle = cms['hero.title'] || 'Manufaktur Tas TNI/Polri & Perlengkapan Dinas Berstandar Mutu Nasional';
  const heroDescription = cms['hero.description'] || `${COMPANY_INFO.name} memfokuskan produksi tas kustom kedinasan, ransel lapangan, kopelrim, draghim, dan aksesoris operasional di pabrik sendiri dengan kontrol kualitas ketat untuk pengadaan skala kecil maupun massal ke seluruh Indonesia.`;
  const heroImage = cms['hero.image'] || '/assets/ran/pabrik-depan.jpg';
  const heroTagline = cms['hero.tagline'] || COMPANY_INFO.tagline;
  const heroWaHref = `https://wa.me/${COMPANY_INFO.phones[0].wa}?text=${encodeURIComponent(
    `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai pemesanan produk.`,
  )}`;

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Pabrik Konveksi Taktis · Kab. Bandung · Berdiri Sejak 2005
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight text-[#091526]">
              {heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {heroDescription}
            </p>

            <blockquote className="mt-5 border-slate-200 text-sm font-medium text-slate-700 italic">
              &ldquo;{heroTagline}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi WhatsApp
              </a>

              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2744] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18365C]"
              >
                Form Penawaran
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={heroImage}
                  alt="Workshop dan Lini Produksi PT. Risvik Abadi Nugraha di Kec. Cangkuang, Bandung"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#091526] px-5 py-3.5 text-xs text-slate-200">
                <span className="flex items-center gap-2 font-medium">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  Fasilitas Produksi Sendiri · Kec. Cangkuang, Kab. Bandung
                </span>
                <span className="text-slate-400">
                  Legalitas &amp; PKP Terdaftar Resmi
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="bg-white p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#091526] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

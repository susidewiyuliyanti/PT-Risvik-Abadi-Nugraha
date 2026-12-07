import {useState} from 'react';
import {Award, CheckCircle2, FileText, FileDown} from 'lucide-react';
import {CERTIFICATIONS, KBLI_LIST, LEGAL_RECORDS} from '../data/companyData';

interface LegalComplianceSectionProps {
  onOpenPdfModal: () => void;
}

export function LegalComplianceSection({onOpenPdfModal}: LegalComplianceSectionProps) {
  const [activeTab, setActiveTab] = useState<'legalitas' | 'kbli'>('legalitas');

  return (
    <section id="legalitas" className="border-b border-slate-800 bg-[#091526] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
              Legalitas &amp; Sertifikasi Mutu
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Kepatuhan Administrasi Pengadaan Pemerintah &amp; Swasta
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Terdaftar resmi dalam sistem OSS RBA, Kemenkumham RI, Pengusaha Kena Pajak (PKP),
              Sistem Informasi Industri Nasional (SIINas), ISO 9001:2015, dan TKDN Kemenperin.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenPdfModal}
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-amber-400/40 bg-amber-500/10 px-5 py-2.5 text-sm font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
          >
            <FileDown className="h-4 w-4" />
            Pratinjau Dokumen Compro 2026
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.code}
              className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.04] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-bold text-amber-400">{cert.code}</span>
                  <Award className="h-5 w-5 text-amber-400" />
                </div>
                <p className="mt-2 font-mono text-xs text-slate-300 tabular-nums">
                  No. {cert.number}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">{cert.scope}</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
                <p className="font-medium text-slate-200">{cert.issuer}</p>
                <p className="mt-0.5 tabular-nums">{cert.validity}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-white/15 bg-[#0F2744]/50">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-amber-400" />
              <span className="font-display text-sm font-bold text-white">
                Register Data Legalitas &amp; Bidang Usaha
              </span>
            </div>

            <div className="flex gap-2" role="tablist" aria-label="Pilih daftar legalitas atau KBLI">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'legalitas'}
                onClick={() => setActiveTab('legalitas')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'legalitas'
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-white/15 text-slate-300 hover:bg-white/5'
                }`}
              >
                Akta, Izin &amp; Pajak ({LEGAL_RECORDS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'kbli'}
                onClick={() => setActiveTab('kbli')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'kbli'
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-white/15 text-slate-300 hover:bg-white/5'
                }`}
              >
                KBLI Terdaftar ({KBLI_LIST.length})
              </button>
            </div>
          </div>

          {activeTab === 'legalitas' ? (
            <div className="divide-y divide-white/10">
              {LEGAL_RECORDS.map((record) => (
                <div
                  key={record.label}
                  className="grid gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="text-sm font-medium text-slate-300 sm:col-span-4">
                    {record.label}
                  </div>
                  <div className="font-mono text-sm font-semibold text-white tabular-nums sm:col-span-4">
                    {record.value}
                  </div>
                  <div className="text-xs text-slate-400 sm:col-span-4">{record.detail}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {KBLI_LIST.map((item) => (
                <div key={item.code} className="bg-[#0B1B31] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-amber-400 tabular-nums">
                      KBLI {item.code}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.scope}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

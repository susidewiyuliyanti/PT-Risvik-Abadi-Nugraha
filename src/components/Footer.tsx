import {RanLogo} from './RanLogo';
import {COMPANY_INFO} from '../data/companyData';

interface FooterProps {
  onOpenPdfModal: () => void;
}

export function Footer({onOpenPdfModal}: FooterProps) {
  return (
    <footer className="bg-[#091526] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <RanLogo className="h-10 w-10 shrink-0" tone="light" />
              <div>
                <p className="font-display text-base font-bold text-white">{COMPANY_INFO.name}</p>
                <p className="text-xs text-amber-400">
                  Berdiri Sejak {COMPANY_INFO.establishedYear} · Kab. Bandung
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Pabrik tas kustom dan perlengkapan dinas (Tas TNI/Polri, Kopelrim, Draghim
              tersertifikasi TKDN 60,67%, serta aksesoris operasional) dengan sistem manajemen mutu
              ISO 9001:2015.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="font-display text-xs font-bold tracking-[0.12em] text-amber-400 uppercase">
                Alamat Kantor &amp; Pabrik
              </h3>
              <ul className="mt-3 space-y-3 text-xs leading-relaxed text-slate-300">
                <li>
                  <strong className="block text-white">Kantor Perusahaan</strong>
                  {COMPANY_INFO.officeAddress}
                </li>
                <li>
                  <strong className="block text-white">Pabrik Produksi</strong>
                  {COMPANY_INFO.factoryAddress}
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold tracking-[0.12em] text-amber-400 uppercase">
                Navigasi &amp; Kontak
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li>
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phones[0].wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-white hover:text-amber-400"
                  >
                    0813-2239-5190
                  </a>{' '}
                  /{' '}
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phones[1].wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-white hover:text-amber-400"
                  >
                    0823-2190-9219
                  </a>
                </li>
                <li>
                  Email:{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white hover:text-amber-400"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>Bank Resmi: {COMPANY_INFO.bank}</li>
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenPdfModal}
                    className="font-semibold text-amber-400 underline underline-offset-4 hover:text-amber-300"
                  >
                    Unduh Company Profile PDF (2026)
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="tabular-nums">
            NIB 0802240020869 · ISO 9001:2015 ID240619015 · TKDN 60,67%
          </p>
        </div>
      </div>
    </footer>
  );
}

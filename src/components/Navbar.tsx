import {useState} from 'react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {RanLogo} from './RanLogo';
import {COMPANY_INFO} from '../data/companyData';

const NAV_LINKS = [
  {label: 'Tentang', href: '#tentang'},
  {label: 'Katalog', href: '#katalog'},
  {label: 'Legalitas', href: '#legalitas'},
  {label: 'Fasilitas', href: '#fasilitas'},
  {label: 'FAQ', href: '#faq'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F7F8FA]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center gap-3 text-slate-900 focus:outline-none"
        >
          <RanLogo className="h-11 w-11 shrink-0" tone="dark" />
          <span className="font-display text-sm font-bold tracking-tight text-slate-950 whitespace-nowrap sm:text-base">
            {COMPANY_INFO.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2744]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#kontak"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F2744] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#18365C] sm:inline-flex"
          >
            Minta Penawaran
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Menu Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0F2744]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${COMPANY_INFO.phones[0].wa}?text=${encodeURIComponent(
                `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai pemesanan produk.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Chat WhatsApp (0813-2239-5190)
            </a>
            <a
              href="#kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F2744] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Minta Penawaran
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

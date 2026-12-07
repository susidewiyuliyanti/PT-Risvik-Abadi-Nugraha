import {useEffect} from 'react';
import {X, Download, ExternalLink} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';

interface PdfViewerModalProps {
  open: boolean;
  onClose: () => void;
}

export function PdfViewerModal({open, onClose}: PdfViewerModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-slate-700 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#091526] px-5 py-3.5 text-white">
          <div>
            <h3 id="pdf-modal-title" className="font-display text-sm font-bold sm:text-base">
              Company Profile Resmi 2026 — {COMPANY_INFO.name}
            </h3>
            <p className="text-xs text-slate-300">
              Dokumen legalitas lengkap, sertifikat ISO 9001:2015, TKDN, dan portofolio produk
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={COMPANY_INFO.pdfUrl}
              download={COMPANY_INFO.pdfFileName}
              className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh PDF
            </a>
            <a
              href={COMPANY_INFO.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Tab Baru
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau PDF"
              className="rounded-md border border-white/20 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <iframe
          src={COMPANY_INFO.pdfUrl}
          title="Company Profile PT. Risvik Abadi Nugraha 2026"
          className="h-full w-full flex-1 bg-slate-100"
        />
      </div>
    </div>
  );
}

import {COMPANY_INFO} from '../data/companyData';

export function FloatingWhatsAppButton() {
  const defaultMessage = `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai pemesanan produk.`;
  const waHref = `https://wa.me/${COMPANY_INFO.phones[0].wa}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi WhatsApp ${COMPANY_INFO.name}`}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-md border border-emerald-800/30 bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#166534] focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 focus:outline-none"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.109 1.156 1.031 2.141 1.359 2.453 1.516.313.156.5.125.688-.094.188-.219.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.797-.172 1.5z" />
      </svg>
      <span className="whitespace-nowrap">Chat WhatsApp</span>
    </a>
  );
}

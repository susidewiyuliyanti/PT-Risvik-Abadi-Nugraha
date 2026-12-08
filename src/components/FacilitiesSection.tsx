import {useState, useEffect} from 'react';
import {Building2, CreditCard, Maximize2, X} from 'lucide-react';
import {COMPANY_INFO, FACILITY_PHOTOS, type FacilityPhoto} from '../data/companyData';
import {FacilitiesLocationMap} from './FacilitiesLocationMap';
import {useSiteContent} from '../context/SiteContentContext';

export function FacilitiesSection() {
  const cms = useSiteContent();
  const facilityTitle = cms['facilities.title'] || 'Kapasitas Pabrik Mandiri & Kontrol Kualitas Internal';
  const facilityDescription = cms['facilities.description'] || 'Kunjungan survei lokasi produksi maupun koordinasi sampel dapat dilakukan langsung ke workshop dan kantor operasional kami di Kabupaten Bandung.';
  const displayPhotos = FACILITY_PHOTOS.map(photo => ({...photo, image: cms['facility.image.' + photo.id] || photo.image}));
  const [zoomPhoto, setZoomPhoto] = useState<FacilityPhoto | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomPhoto(null);
      }
    };
    if (zoomPhoto) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [zoomPhoto]);

  return (
    <section id="fasilitas" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            Fasilitas &amp; Alamat Operasional
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
            {facilityTitle}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {facilityDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {displayPhotos.map((photo, index) => {
            const spanClass = index < 2 ? 'md:col-span-6' : 'md:col-span-4';
            return (
              <figure
                key={photo.id}
                className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100 focus:outline-none"
                  aria-label={`Perbesar foto ${photo.title}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-950/75 text-white opacity-90 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold text-[#091526]">{photo.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{photo.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-[#0F2744]" />
              <h3 className="font-display text-base font-bold text-[#091526]">
                Kantor Perusahaan &amp; Pabrik Produksi
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {COMPANY_INFO.officeAddress}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2.5">
              <CreditCard className="h-5 w-5 text-[#0F2744]" />
              <h3 className="font-display text-base font-bold text-[#091526]">
                Pembayaran &amp; Rekening Resmi
              </h3>
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-900">{COMPANY_INFO.bank}</p>
            <p className="mt-1 text-sm text-slate-600">
              Uang muka (DP) 50% saat mulai produksi, pelunasan sebelum barang dikirim.
            </p>
          </div>
        </div>

        <div id="lokasi" className="mt-10">
          <FacilitiesLocationMap />
        </div>
      </div>

      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={zoomPhoto.title}
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-lg border border-white/15 bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomPhoto(null)}
              aria-label="Tutup foto fasilitas"
              className="absolute top-3 right-3 z-10 rounded-md bg-slate-950/80 p-2 text-white hover:bg-slate-950"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomPhoto.image}
              alt={zoomPhoto.title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="border-t border-white/10 p-4 text-white">
              <p className="font-display text-base font-bold">{zoomPhoto.title}</p>
              <p className="mt-1 text-sm text-slate-300">{zoomPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

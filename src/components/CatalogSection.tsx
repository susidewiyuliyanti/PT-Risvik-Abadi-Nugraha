import {useState, useMemo, useEffect} from 'react';
import {Search, ArrowRight, X, ShieldCheck, Layers, Briefcase, MessageCircle} from 'lucide-react';
import {COMPANY_INFO, PRODUCTS, type ProductCategory, type ProductItem} from '../data/companyData';
import {useSiteContent} from '../context/SiteContentContext';

interface CatalogSectionProps {
  onRequestQuoteForProduct: (productName: string, category: string) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Semua',
  'Tas TNI & Polri',
  'Kopelrim & Draghim',
  'Perlengkapan & Aksesoris',
];

export function CatalogSection({onRequestQuoteForProduct}: CatalogSectionProps) {
  const cms = useSiteContent();
  const catalogTitle = cms['catalog.title'] || 'Tas Kedinasan, Kopelrim, Draghim & Perlengkapan Taktis';
  const catalogDescription = cms['catalog.description'] || 'Spesifikasi material, warna matra, emblem bordir maupun cetak emboss, serta kapasitas dapat disesuaikan dengan rancangan pengadaan instansi Anda.';
  const displayProducts = useMemo(() => PRODUCTS.map(product => ({...product, image: cms['product.image.' + product.id] || product.image})), [cms]);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    if (selectedProduct) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return displayProducts.filter((item) => {
      const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.specs.material.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery, displayProducts]);

  return (
    <section id="katalog" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Katalog Produksi
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
              {catalogTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {catalogDescription}
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk atau bahan..."
              aria-label="Cari produk dalam katalog"
              className="w-full rounded-md border border-slate-300 bg-[#F7F8FA] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter kategori produk"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count =
              category === 'Semua'
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#0F2744] bg-[#0F2744] text-white'
                    : 'border-slate-200 bg-[#F7F8FA] text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {category}{' '}
                <span className={`ml-1 tabular-nums ${active ? 'text-amber-300' : 'text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-lg border border-slate-200 bg-[#F7F8FA] px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-slate-800">
              Tidak ditemukan produk yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100 text-left focus:outline-none"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wider text-[#B45309] uppercase">
                    <span>{product.category}</span>
                    {product.specs.certification && (
                      <span className="text-[#0F2744]">TKDN 60,67%</span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#091526]">
                    {product.name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {product.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-sm font-semibold text-[#0F2744] hover:text-[#B45309]"
                    >
                      Lihat Spesifikasi
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestQuoteForProduct(product.name, product.category)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[#0F2744]"
                    >
                      Pesan Kustom
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-12">
              <div className="border-b border-slate-200 bg-slate-100 md:col-span-5 md:border-r md:border-b-0">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full max-h-80 w-full object-cover md:max-h-full"
                />
              </div>

              <div className="p-6 sm:p-7 md:col-span-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                      {selectedProduct.category}
                    </p>
                    <h3
                      id="product-modal-title"
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#091526]"
                    >
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Tutup detail produk"
                    className="rounded-md border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {selectedProduct.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
                  <div className="flex gap-3">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2744]" />
                    <div>
                      <dt className="font-semibold text-slate-900">Material &amp; Konstruksi</dt>
                      <dd className="text-slate-600">{selectedProduct.specs.material}</dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2744]" />
                    <div>
                      <dt className="font-semibold text-slate-900">Opsi Kustomisasi</dt>
                      <dd className="text-slate-600">{selectedProduct.specs.customization}</dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                    <div>
                      <dt className="font-semibold text-slate-900">Peruntukan &amp; Sertifikasi</dt>
                      <dd className="text-slate-600">
                        {selectedProduct.specs.usage}
                        {selectedProduct.specs.certification
                          ? ` · ${selectedProduct.specs.certification}`
                          : ''}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 rounded-md border border-slate-200 bg-[#F7F8FA] px-4 py-3 text-xs text-slate-600">
                  Minimal order fleksibel · Tersedia sampel pra-produksi · Skema DP 50% mulai
                  pengerjaan
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phones[0].wa}?text=${encodeURIComponent(
                      `Halo ${COMPANY_INFO.name}, saya tertarik dengan produk "${selectedProduct.name}" (${selectedProduct.category}). Mohon informasi harga dan estimasi produksinya.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedProduct.name;
                      const cat = selectedProduct.category;
                      setSelectedProduct(null);
                      onRequestQuoteForProduct(name, cat);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#0F2744] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#18365C]"
                  >
                    Isi Form Penawaran
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

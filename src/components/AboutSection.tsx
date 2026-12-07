import {CheckCircle2, Factory, Layers, Sparkles, Clock} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  MISSION_LIST,
  SERVICE_ADVANTAGES,
  VISION_TEXT,
} from '../data/companyData';

export function AboutSection() {
  return (
    <section id="tentang" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Profil Perusahaan
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
              Mitra Produksi Langsung dari Pabrik Sejak 2005
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Didirikan pada tahun 2005 dan dipimpin oleh{' '}
              <span className="font-semibold text-slate-900">{COMPANY_INFO.director}</span>,{' '}
              {COMPANY_INFO.name} adalah pabrik tas kustom dan perlengkapan dinas di Kabupaten
              Bandung yang berstatus {COMPANY_INFO.entityType} dengan modal usaha{' '}
              <span className="tabular-nums font-semibold text-slate-900">
                {COMPANY_INFO.capital}
              </span>
              .
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Seluruh proses pemotongan pola, penjahitan industri, pemasangan emblem, hingga
              pengecekan akhir (QC) dikerjakan secara internal di workshop kami untuk melayani
              pesanan partai kecil maupun kontrak pengadaan skala besar instansi TNI, POLRI, dan
              korporasi di seluruh Indonesia.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="rounded-md border border-slate-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#091526]">{val.title}</h3>
                    <span className="font-display text-xs font-bold tracking-wider text-[#B45309] tabular-nums">
                      {val.number}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#091526] p-6 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
                Visi Perusahaan
              </p>
              <p className="mt-3 font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
                &ldquo;{VISION_TEXT}&rdquo;
              </p>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
                  Misi Perusahaan
                </p>
                <ol className="mt-4 grid gap-4 sm:grid-cols-2">
                  {MISSION_LIST.map((mission) => (
                    <li
                      key={mission.number}
                      className="rounded-md border border-white/10 bg-white/5 p-4"
                    >
                      <span className="font-display text-xs font-bold text-amber-400 tabular-nums">
                        {mission.number}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{mission.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                    Komitmen Layanan
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#091526]">
                    Keunggulan Bekerja Sama dengan PT. RAN
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-4 w-4 text-[#B45309]" />
                  Respon &lt; 5 Menit
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {SERVICE_ADVANTAGES.map((adv, idx) => {
                  const icons = [CheckCircle2, Clock, Sparkles, Factory, Layers];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={adv.title}
                      className={`rounded-md border border-slate-200 bg-[#F7F8FA] p-4 ${
                        idx === SERVICE_ADVANTAGES.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0 text-[#0F2744]" />
                        <h4 className="font-display text-sm font-bold text-[#091526]">
                          {adv.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{adv.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

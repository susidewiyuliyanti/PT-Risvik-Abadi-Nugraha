import {useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Building2,
  Compass,
  ExternalLink,
  Loader2,
  Navigation,
  Search,
  X,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import {useAutocompleteSuggestions} from '../hooks/useAutocompleteSuggestions';
import {RouteRenderer, type RouteMetrics} from './RouteRenderer';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

interface RanSiteConfig {
  id: 'headquarters';
  title: string;
  subtitle: string;
  officialAddress: string;
  searchQuery: string;
  pinBg: string;
  pinBorder: string;
  pinGlyph: string;
}

interface ResolvedSite {
  config: RanSiteConfig;
  position: google.maps.LatLngLiteral;
  formattedAddress: string;
  googleMapsURI: string;
  attributions: Array<{provider: string; providerURI: string | null}>;
}

const RAN_SITE: RanSiteConfig = {
  id: 'headquarters',
  title: 'Kantor Perusahaan & Pabrik Produksi',
  subtitle: 'PT Rivsik Abadi Nugraha · Kec. Cangkuang',
  officialAddress: COMPANY_INFO.officeAddress,
  searchQuery: 'Nagrak Cangkuang Kabupaten Bandung Jawa Barat 40238',
  pinBg: '#0F2744',
  pinBorder: '#091526',
  pinGlyph: '#F59E0B',
};

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.message} ${String(err)}` : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded') ||
    text.includes('429')
  );
}

function formatDuration(millis: number): string {
  const totalMinutes = Math.max(1, Math.round(millis / 60000));
  if (totalMinutes < 60) {
    return `${totalMinutes} menit`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} jam ${mins} mnt` : `${hours} jam`;
}

interface SiteMarkerProps {
  site: ResolvedSite;
  isInfoOpen: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
}

function SiteMarker({site, isInfoOpen, onSelect, onCloseInfo}: SiteMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={site.position}
        title={site.config.title}
        zIndex={20}
        onClick={onSelect}
      >
        <Pin
          background={site.config.pinBg}
          borderColor={site.config.pinBorder}
          glyphColor={site.config.pinGlyph}
          scale={1.15}
        />
      </AdvancedMarker>

      {isInfoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={300} onCloseClick={onCloseInfo}>
          <div className="p-1 text-slate-900">
            <p className="text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
              {site.config.subtitle}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-[#091526]">
              {site.config.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {site.config.officialAddress}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Area Google Maps: {site.formattedAddress}
            </p>
            <a
              href={site.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2744] underline underline-offset-2 hover:text-[#B45309]"
            >
              Buka di Google Maps
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface MapViewportControllerProps {
  site: ResolvedSite | null;
  hasActiveRoute: boolean;
}

function MapViewportController({site, hasActiveRoute}: MapViewportControllerProps) {
  const map = useMap();
  const centeredRef = useRef(false);

  useEffect(() => {
    if (!map || !site || hasActiveRoute || centeredRef.current) return;
    map.panTo(site.position);
    map.setZoom(14);
    centeredRef.current = true;
  }, [map, site, hasActiveRoute]);

  return null;
}

function InteractiveMapContent() {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [resolvedSite, setResolvedSite] = useState<ResolvedSite | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const [originQuery, setOriginQuery] = useState('');
  const [originLocation, setOriginLocation] = useState<{
    label: string;
    coords: google.maps.LatLngLiteral;
  } | null>(null);
  const [travelMode, setTravelMode] = useState<google.maps.TravelModeString>('DRIVING');
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);

  const lastFetchedRef = useRef<string | null>(null);
  const inFlightRef = useRef<Promise<ResolvedSite | null> | null>(null);

  const {
    suggestions,
    isLoading: suggestionsLoading,
    error: suggestionsError,
    retry: retrySuggestions,
    resetSession,
  } = useAutocompleteSuggestions(originQuery, {
    includedRegionCodes: ['id'],
    language: 'id',
  });

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = 'ran-cangkuang-hq-v1';
    if (lastFetchedRef.current === requestKey) return;

    let cancelled = false;

    const loadSite = async (): Promise<ResolvedSite | null> => {
      const {places} = await placesLib.Place.searchByText({
        textQuery: RAN_SITE.searchQuery,
        fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
        language: 'id',
        region: 'ID',
        maxResultCount: 1,
        internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
      });

      const match = places?.[0];
      if (!match || !match.location) {
        return null;
      }

      return {
        config: RAN_SITE,
        position: match.location.toJSON(),
        formattedAddress: match.formattedAddress ?? RAN_SITE.officialAddress,
        googleMapsURI:
          match.googleMapsURI ??
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            RAN_SITE.officialAddress,
          )}`,
        attributions: (match.attributions ?? []).map((attr) => ({
          provider: attr.provider ?? '',
          providerURI: attr.providerURI ?? null,
        })),
      };
    };

    const promise = inFlightRef.current ?? loadSite();
    inFlightRef.current = promise;

    promise
      .then((site) => {
        if (cancelled) return;
        inFlightRef.current = null;
        lastFetchedRef.current = requestKey;
        if (!site) {
          setLookupError('Lokasi belum dapat dimuat dari Google Maps Places API.');
          return;
        }
        setResolvedSite(site);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        inFlightRef.current = null;
        lastFetchedRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        console.error('Place searchByText failed:', err);
        setLookupError('Gagal memuat koordinat lokasi dari Google Maps Platform.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      const predictionText = suggestion.placePrediction.text.text;
      const place = suggestion.placePrediction.toPlace();
      try {
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        if (place.location) {
          setOriginLocation({
            label: place.formattedAddress || predictionText,
            coords: place.location.toJSON(),
          });
          setOriginQuery('');
          setRouteError(null);
          resetSession();
        }
      } catch (err: unknown) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        console.error('Origin place fetchFields failed:', err);
        setRouteError('Gagal mengambil koordinat titik keberangkatan.');
      }
    },
    [placesLib, resetSession],
  );

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setRouteError('Peramban Anda tidak mendukung fitur geolokasi.');
      return;
    }
    setGeoLoading(true);
    setRouteError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        setOriginLocation({
          label: 'Lokasi Anda Saat Ini',
          coords: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
        });
        setOriginQuery('');
      },
      () => {
        setGeoLoading(false);
        setRouteError('Akses lokasi ditolak atau tidak tersedia.');
      },
      {enableHighAccuracy: false, timeout: 8000},
    );
  };

  const handleRouteComputed = useCallback(
    (metrics: RouteMetrics | null, errorMsg?: string | null) => {
      setRouteMetrics(metrics);
      setRouteError(errorMsg ?? null);
    },
    [],
  );

  const uniqueAttributions = (resolvedSite?.attributions ?? []).filter(
    (attr, idx, arr) => attr.provider && arr.findIndex((x) => x.provider === attr.provider) === idx,
  );

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        Peta interaktif Google Maps belum dapat dimuat karena kunci API tidak valid atau batas
        kuota tercapai. Anda tetap dapat melihat alamat Kantor Perusahaan &amp; Pabrik Produksi di
        atas.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-slate-200 p-5 sm:p-6 lg:col-span-4 lg:border-r lg:border-b-0">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Peta Lokasi &amp; Rute Kunjungan
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#091526]">
              Kunjungi Kantor Perusahaan &amp; Pabrik Produksi
            </h3>

            <div className="mt-5 rounded-md border border-[#0F2744] bg-[#0F2744]/5 p-4 text-left">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[#091526]">
                <Building2 className="h-4 w-4 shrink-0 text-[#0F2744]" />
                {RAN_SITE.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {RAN_SITE.officialAddress}
              </p>
              {resolvedSite && (
                <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                  {resolvedSite.formattedAddress}
                </p>
              )}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <label
                htmlFor="origin-search"
                className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
              >
                Hitung Rute Dari Lokasi Anda
              </label>

              <div className="relative mt-2">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="origin-search"
                  type="text"
                  value={originQuery}
                  onChange={(e) => setOriginQuery(e.target.value)}
                  placeholder="Cari kota, stasiun, atau alamat asal..."
                  className="w-full rounded-md border border-slate-300 bg-[#F7F8FA] py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-white focus:outline-none"
                />
                {originQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setOriginQuery('');
                      resetSession();
                    }}
                    aria-label="Hapus pencarian asal"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {suggestionsLoading && (
                <p className="mt-1.5 text-xs text-slate-500">Mencari saran alamat...</p>
              )}

              {suggestionsError && (
                <div className="mt-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  Gagal memuat saran lokasi.{' '}
                  <button
                    type="button"
                    onClick={retrySuggestions}
                    className="font-semibold underline"
                  >
                    Coba lagi
                  </button>
                </div>
              )}

              {suggestions.length > 0 && (
                <ul className="mt-1.5 max-h-48 divide-y divide-slate-100 overflow-y-auto rounded-md border border-slate-200 bg-white shadow-sm">
                  {suggestions.map((suggestion) => {
                    const pred = suggestion.placePrediction;
                    if (!pred) return null;
                    return (
                      <li key={pred.placeId || pred.text.text}>
                        <button
                          type="button"
                          onClick={() => void handleSelectSuggestion(suggestion)}
                          className="w-full px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 hover:text-[#091526]"
                        >
                          {pred.text.text}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={geoLoading}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                >
                  {geoLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Compass className="h-3.5 w-3.5 text-[#B45309]" />
                  )}
                  Gunakan Lokasi Saat Ini
                </button>

                {originLocation && (
                  <button
                    type="button"
                    onClick={() => {
                      setOriginLocation(null);
                      setRouteMetrics(null);
                      setRouteError(null);
                    }}
                    className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    Reset Rute
                  </button>
                )}
              </div>

              {originLocation && (
                <div className="mt-3 rounded-md border border-slate-200 bg-[#F7F8FA] p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">Dari: {originLocation.label}</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setTravelMode('DRIVING')}
                        className={`rounded px-2 py-1 text-[11px] font-semibold ${
                          travelMode === 'DRIVING'
                            ? 'bg-[#0F2744] text-white'
                            : 'bg-white text-slate-600'
                        }`}
                      >
                        Mobil
                      </button>
                      <button
                        type="button"
                        onClick={() => setTravelMode('TRANSIT')}
                        className={`rounded px-2 py-1 text-[11px] font-semibold ${
                          travelMode === 'TRANSIT'
                            ? 'bg-[#0F2744] text-white'
                            : 'bg-white text-slate-600'
                        }`}
                      >
                        Transit
                      </button>
                    </div>
                  </div>

                  {routeMetrics && (
                    <div className="mt-2 flex items-center gap-3 border-t border-slate-200 pt-2 text-slate-700">
                      <span className="font-bold text-[#091526] tabular-nums">
                        {(routeMetrics.distanceMeters / 1000).toFixed(1)} km
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-semibold text-[#B45309] tabular-nums">
                        Estimasi {formatDuration(routeMetrics.durationMillis)}
                      </span>
                    </div>
                  )}

                  {routeError && <p className="mt-2 text-red-700">{routeError}</p>}
                </div>
              )}
            </div>
          </div>

          {resolvedSite && (
            <div className="mt-5 border-t border-slate-200 pt-4">
              <a
                href={
                  originLocation
                    ? `https://www.google.com/maps/dir/?api=1&origin=${originLocation.coords.lat},${originLocation.coords.lng}&destination=${resolvedSite.position.lat},${resolvedSite.position.lng}`
                    : resolvedSite.googleMapsURI
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F2744] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#18365C]"
              >
                <Navigation className="h-4 w-4" />
                Petunjuk Arah di Google Maps
              </a>
            </div>
          )}
        </div>

        <div className="relative h-[420px] w-full bg-slate-100 sm:h-[480px] lg:col-span-8 lg:h-auto lg:min-h-[520px]">
          {lookupError ? (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-600">
              {lookupError}
            </div>
          ) : !resolvedSite ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-sm text-slate-600">
              <Loader2 className="h-6 w-6 animate-spin text-[#0F2744]" />
              <span>Memuat peta lokasi Kantor Perusahaan &amp; Pabrik Produksi PT. RAN...</span>
            </div>
          ) : (
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={resolvedSite.position}
              defaultZoom={14}
              gestureHandling="greedy"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{width: '100%', height: '100%'}}
            >
              <MapViewportController
                site={resolvedSite}
                hasActiveRoute={Boolean(originLocation)}
              />

              <SiteMarker
                site={resolvedSite}
                isInfoOpen={infoOpen}
                onSelect={() => setInfoOpen(true)}
                onCloseInfo={() => setInfoOpen(false)}
              />

              {originLocation && (
                <AdvancedMarker position={originLocation.coords} title={originLocation.label}>
                  <Pin background="#15803D" borderColor="#14532D" glyphColor="#FFFFFF" />
                </AdvancedMarker>
              )}

              {originLocation && (
                <RouteRenderer
                  origin={originLocation.coords}
                  destination={resolvedSite.position}
                  travelMode={travelMode}
                  onRouteComputed={handleRouteComputed}
                />
              )}
            </GoogleMap>
          )}
        </div>
      </div>

      {uniqueAttributions.length > 0 && (
        <div className="border-t border-slate-200 bg-[#F7F8FA] px-5 py-2 text-[11px] text-slate-500">
          Sumber data tempat:{' '}
          {uniqueAttributions.map((attr, i) => (
            <span key={attr.provider}>
              {i > 0 ? ', ' : ''}
              {attr.providerURI ? (
                <a
                  href={attr.providerURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  {attr.provider}
                </a>
              ) : (
                attr.provider
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function MapWithoutApiKey() {
  const mapQuery = encodeURIComponent(RAN_SITE.officialAddress);
  const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-slate-200 p-5 sm:p-6 lg:col-span-4 lg:border-r lg:border-b-0">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Peta Lokasi Kantor
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#091526]">
              {RAN_SITE.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {RAN_SITE.officialAddress}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Peta tetap tersedia tanpa konfigurasi Google Maps API. Anda dapat memperbesar,
              memperkecil, dan menggeser peta di sebelah kanan.
            </p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F2744] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#18365C]"
          >
            <Navigation className="h-4 w-4" />
            Petunjuk Arah di Google Maps
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        <div className="relative h-[420px] w-full bg-slate-100 sm:h-[480px] lg:col-span-8 lg:h-[520px]">
          <iframe
            title="Peta lokasi PT Rivsik Abadi Nugraha"
            src={embedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

export function FacilitiesLocationMap() {
  if (!MAPS_API_KEY) {
    return <MapWithoutApiKey />;
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker', 'routes']}
      language="id"
      region="ID"
    >
      <InteractiveMapContent />
    </APIProvider>
  );
}

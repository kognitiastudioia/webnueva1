import { useEffect, useState } from 'react';
import { Check, MapPin, Trees, X } from 'lucide-react';
import { Sede } from '../types';
import { ResilientImage } from './ResilientImage';

interface SedeDetailModalProps {
  sede: Sede | null;
  onClose: () => void;
  onRequestOrientation: (sede: Sede) => void;
}

type GalleryTab = 'exterior' | 'plano' | 'rutina';

export function SedeDetailModal({ sede, onClose, onRequestOrientation }: SedeDetailModalProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('exterior');

  useEffect(() => {
    setActiveTab('exterior');
  }, [sede?.id]);

  useEffect(() => {
    if (!sede) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sede, onClose]);

  if (!sede) return null;

  const availableSlots = Math.max(0, sede.totalCapacity - sede.occupiedSlots);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3B48]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sede-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#1E4D40]/15 bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1E4D40]/10 bg-[#FAF9F6]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#1E4D40]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sede.locationLabel}</span>
            </p>
            <h3 id="sede-modal-title" className="mt-0.5 font-display text-xl font-semibold text-[#1B3B48]">
              {sede.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalles de la sede"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48] transition-colors hover:bg-[#1E4D40]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D40]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2EFE9] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('exterior')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'exterior'
                  ? 'bg-white text-[#1B3B48] shadow-xs'
                  : 'text-[#1B3B48]/70 hover:text-[#1B3B48]'
              }`}
            >
              Vista exterior y jardines
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('plano')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'plano'
                  ? 'bg-white text-[#1B3B48] shadow-xs'
                  : 'text-[#1B3B48]/70 hover:text-[#1B3B48]'
              }`}
            >
              Distribución del espacio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('rutina')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === 'rutina'
                  ? 'bg-white text-[#1B3B48] shadow-xs'
                  : 'text-[#1B3B48]/70 hover:text-[#1B3B48]'
              }`}
            >
              Convivencia cotidiana
            </button>
          </div>

          {activeTab === 'exterior' && (
            <div className="overflow-hidden rounded-xl border border-[#1E4D40]/12 bg-white">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <ResilientImage
                  src={sede.imageUrl}
                  alt={sede.imageAlt}
                  fallbackTitle={sede.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#1E4D40]/10 border-t border-[#1E4D40]/10 bg-white px-4 py-3 text-center">
                <div>
                  <p className="text-[11px] text-[#1B3B48]/60">Superficie</p>
                  <p className="font-display text-xs font-semibold text-[#1B3B48] sm:text-sm">
                    {sede.highlights.surface}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#1B3B48]/60">Entorno verde</p>
                  <p className="font-display text-xs font-semibold text-[#1B3B48] sm:text-sm">
                    {sede.highlights.gardenArea}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#1B3B48]/60">Cupos disponibles</p>
                  <p className="font-display text-xs font-semibold text-[#1E4D40] tabular-nums sm:text-sm">
                    {availableSlots} de {sede.totalCapacity}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'plano' && (
            <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-display text-sm font-semibold text-[#1B3B48]">
                  Zonificación arquitectónica · {sede.name}
                </p>
                <span className="text-xs text-[#1E4D40]">{sede.highlights.environment}</span>
              </div>
              <svg
                viewBox="0 0 640 280"
                className="w-full rounded-lg border border-[#1E4D40]/10 bg-[#FAF9F6]"
                role="img"
                aria-label={`Esquema de distribución de áreas verdes, descanso y atención en ${sede.name}`}
              >
                <rect x="16" y="16" width="608" height="248" rx="12" fill="#F2EFE9" stroke="#1E4D40" strokeOpacity="0.2" />
                <rect x="32" y="32" width="180" height="216" rx="8" fill="#1E4D40" fillOpacity="0.1" stroke="#1E4D40" strokeOpacity="0.35" />
                <text x="122" y="128" textAnchor="middle" fill="#1E4D40" fontSize="13" fontWeight="600">
                  Jardines y Senderos
                </text>
                <text x="122" y="148" textAnchor="middle" fill="#1B3B48" fillOpacity="0.7" fontSize="11">
                  {sede.highlights.gardenArea}
                </text>

                <rect x="228" y="32" width="192" height="100" rx="8" fill="#FFFFFF" stroke="#1B3B48" strokeOpacity="0.2" />
                <text x="324" y="76" textAnchor="middle" fill="#1B3B48" fontSize="13" fontWeight="600">
                  Zonas de Descanso
                </text>
                <text x="324" y="96" textAnchor="middle" fill="#1B3B48" fillOpacity="0.7" fontSize="11">
                  Habitaciones y salas serenas
                </text>

                <rect x="228" y="148" width="192" height="100" rx="8" fill="#FFFFFF" stroke="#1B3B48" strokeOpacity="0.2" />
                <text x="324" y="192" textAnchor="middle" fill="#1B3B48" fontSize="13" fontWeight="600">
                  Comedor y Talleres
                </text>
                <text x="324" y="212" textAnchor="middle" fill="#1B3B48" fillOpacity="0.7" fontSize="11">
                  Convivencia cotidiana
                </text>

                <rect x="436" y="32" width="172" height="216" rx="8" fill="#D98A6C" fillOpacity="0.14" stroke="#D98A6C" strokeOpacity="0.45" />
                <text x="522" y="128" textAnchor="middle" fill="#1B3B48" fontSize="13" fontWeight="600">
                  Evaluación y Familia
                </text>
                <text x="522" y="148" textAnchor="middle" fill="#1B3B48" fillOpacity="0.75" fontSize="11">
                  Salas confidenciales
                </text>
              </svg>
            </div>
          )}

          {activeTab === 'rutina' && (
            <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
              <div className="mb-3 flex items-center gap-2 text-[#1E4D40]">
                <Trees className="h-4 w-4" aria-hidden="true" />
                <p className="font-display text-sm font-semibold text-[#1B3B48]">
                  Ritmo diario en {sede.name}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-[#FAF9F6] p-3.5">
                  <p className="text-xs font-semibold text-[#1E4D40]">Mañana</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1B3B48]/80">
                    Desayuno tranquilo, caminata por áreas verdes y espacios de orientación profesional.
                  </p>
                </div>
                <div className="rounded-lg bg-[#FAF9F6] p-3.5">
                  <p className="text-xs font-semibold text-[#1E4D40]">Tarde</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1B3B48]/80">
                    Talleres de bienestar integral, descanso en terrazas y entrevistas familiares programadas.
                  </p>
                </div>
                <div className="rounded-lg bg-[#FAF9F6] p-3.5">
                  <p className="text-xs font-semibold text-[#1E4D40]">Noche</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1B3B48]/80">
                    Cena equilibrada, lectura en ambientes silenciosos y descanso nocturno protegido.
                  </p>
                </div>
              </div>
            </div>
          )}

          <p className="mt-5 text-sm leading-relaxed text-[#1B3B48]/85">{sede.fullDescription}</p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-[#1E4D40]/10 bg-white p-4">
              <h4 className="font-display text-sm font-semibold text-[#1B3B48]">Áreas verdes</h4>
              <ul className="mt-3 space-y-2">
                {sede.greenAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#1B3B48]/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#1E4D40]/10 bg-white p-4">
              <h4 className="font-display text-sm font-semibold text-[#1B3B48]">Zonas de descanso</h4>
              <ul className="mt-3 space-y-2">
                {sede.restZones.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#1B3B48]/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#1E4D40]/10 bg-white p-4">
              <h4 className="font-display text-sm font-semibold text-[#1B3B48]">Convivencia cotidiana</h4>
              <ul className="mt-3 space-y-2">
                {sede.dailyCoexistence.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#1B3B48]/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-[#1E4D40]/10 pt-5 sm:flex-row">
            <p className="text-xs text-[#1B3B48]/70">
              Orientación confidencial para coordinar visita o evaluación inicial en {sede.name}.
            </p>
            <button
              type="button"
              onClick={() => onRequestOrientation(sede)}
              className="w-full shrink-0 rounded-lg bg-[#1E4D40] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#163B31] sm:w-auto"
            >
              Solicitar orientación sobre esta sede
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

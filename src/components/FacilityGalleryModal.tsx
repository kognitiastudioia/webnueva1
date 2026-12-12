import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, X } from 'lucide-react';
import { FacilityPhoto } from '../types';
import { ResilientImage } from './ResilientImage';

interface FacilityGalleryModalProps {
  isOpen: boolean;
  photos: FacilityPhoto[];
  initialIndex?: number;
  onClose: () => void;
  onRequestOrientation: () => void;
}

export function FacilityGalleryModal({
  isOpen,
  photos,
  initialIndex = 0,
  onClose,
  onRequestOrientation,
}: FacilityGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(initialIndex);
      setViewMode('single');
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || photos.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (viewMode === 'single' && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % photos.length);
      }
      if (viewMode === 'single' && e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, photos.length, viewMode, onClose]);

  if (!isOpen || photos.length === 0) return null;

  const currentPhoto = photos[activeIndex] || photos[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#132933] text-[#FAF9F6]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
    >
      {/* Barra superior a pantalla completa */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#0D1E26]/95 px-4 py-3 backdrop-blur-md sm:px-8 sm:py-4">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#7FC4AE]">
            {currentPhoto.category} <span aria-hidden="true">·</span>{' '}
            <span className="tabular-nums">
              Fotografía {activeIndex + 1} de {photos.length}
            </span>
          </p>
          <h3
            id="gallery-modal-title"
            className="mt-0.5 truncate font-display text-base font-semibold text-[#FAF9F6] sm:text-xl"
          >
            Galería de Nuestras Instalaciones
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'single' ? 'grid' : 'single'))}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#FAF9F6] whitespace-nowrap transition-colors hover:bg-white/12 sm:text-sm"
          >
            {viewMode === 'single' ? (
              <>
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>Ver todas ({photos.length})</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>Vista individual</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestOrientation();
            }}
            className="hidden rounded-lg bg-[#1E4D40] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#276353] md:inline-flex"
          >
            Solicitar orientación confidencial
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería de instalaciones"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-white/15"
          >
            <X className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Cerrar</span>
          </button>
        </div>
      </header>

      {/* Área principal a pantalla completa */}
      {viewMode === 'single' ? (
        <>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-16 sm:py-6">
            <ResilientImage
              src={currentPhoto.imageUrl}
              alt={currentPhoto.imageAlt}
              fallbackTitle={currentPhoto.title}
              className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Fotografía anterior"
              className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0D1E26]/85 text-[#FAF9F6] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#1E4D40] sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente fotografía"
              className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0D1E26]/85 text-[#FAF9F6] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#1E4D40] sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Pie con descripción y tira de miniaturas */}
          <footer className="shrink-0 border-t border-white/10 bg-[#0D1E26]/95 px-4 py-3 sm:px-8 sm:py-4">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 lg:max-w-xl">
                <h4 className="font-display text-sm font-semibold text-[#FAF9F6] sm:text-base">
                  {currentPhoto.title}
                </h4>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#FAF9F6]/75 sm:text-sm">
                  {currentPhoto.description}
                </p>
              </div>

              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 lg:pb-0">
                {photos.map((photo, index) => {
                  const isSelected = index === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Ver ${photo.title}`}
                      className={`group relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all sm:h-16 sm:w-24 ${
                        isSelected
                          ? 'border-[#7FC4AE] ring-2 ring-[#7FC4AE]/40'
                          : 'border-white/15 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={photo.imageUrl}
                        alt={photo.imageAlt}
                        fallbackTitle={photo.title}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 flex justify-center md:hidden">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestOrientation();
                }}
                className="w-full rounded-lg bg-[#1E4D40] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#276353]"
              >
                Solicitar orientación confidencial
              </button>
            </div>
          </footer>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setViewMode('single');
                  }}
                  className={`group overflow-hidden rounded-xl border bg-[#0D1E26] text-left transition-all ${
                    isSelected
                      ? 'border-[#7FC4AE] ring-2 ring-[#7FC4AE]/30'
                      : 'border-white/12 hover:border-white/35'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#132933]">
                    <ResilientImage
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      fallbackTitle={photo.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#7FC4AE]">{photo.category}</p>
                    <h4 className="mt-1 font-display text-base font-semibold text-[#FAF9F6]">
                      {photo.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FAF9F6]/70">
                      {photo.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


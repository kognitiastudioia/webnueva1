import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CLINIC_CONTACT, SPECIALISTS_DATA } from '../data/mockData';
import { Specialist, SpecialistCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface SpecialistsTabProps {
  onBackHome: () => void;
  onRequestOrientation: (specialist?: Specialist) => void;
}

const CATEGORIES: SpecialistCategory[] = [
  'Todos',
  'Medicina y Psiquiatría',
  'Psicología y Familia',
];

export function SpecialistsTab({
  onBackHome,
  onRequestOrientation,
}: SpecialistsTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<SpecialistCategory>('Todos');

  const filteredSpecialists = useMemo(() => {
    if (selectedCategory === 'Todos') return SPECIALISTS_DATA;
    return SPECIALISTS_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="bg-[#FAF9F6] pb-16 pt-8 lg:pb-24 lg:pt-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Top Breadcrumb & Intro */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#1E4D40]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <button
              type="button"
              onClick={onBackHome}
              className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D40] transition-colors hover:text-[#163B31]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver al inicio</span>
            </button>

            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D98A6C]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                Equipo multidisciplinario
              </span>
            </div>

            <h1
              className="font-display font-semibold tracking-tight text-[#1B3B48] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)', lineHeight: 1.15 }}
            >
              Nuestros Especialistas
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#1B3B48]/80 sm:text-base">
              Contamos con profesionales de la salud mental, psicología clínica y medicina general que trabajan de forma coordinada en nuestros programas residencial y ambulatorio.
            </p>
          </div>

          {/* Specialty Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#1E4D40]/12 bg-[#F2EFE9] p-1 lg:self-auto"
            role="group"
            aria-label="Filtrar especialistas por área"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#1E4D40] text-white'
                      : 'text-[#1B3B48]/80 hover:text-[#1B3B48]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpecialists.map((specialist) => (
            <article
              key={specialist.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#1E4D40]/12 bg-white transition-colors hover:border-[#1E4D40]/30"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F2EFE9]">
                <ResilientImage
                  src={specialist.imageUrl}
                  alt={specialist.imageAlt}
                  fallbackTitle={specialist.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[#1E4D40]">
                  {specialist.category} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{specialist.experienceYears} años de experiencia</span>
                </p>

                <h2 className="mt-2 font-display text-xl font-semibold text-[#1B3B48]">
                  {specialist.name}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#1B3B48]/70">{specialist.role}</p>

                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">{specialist.bio}</p>

                <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#1E4D40]/10 pt-4">
                  {specialist.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#1B3B48]/80"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4D40]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1E4D40]/10 pt-4">
                  <span className="text-[11px] font-medium text-[#1B3B48]/65">
                    {specialist.modality}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestOrientation(specialist)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2EFE9] px-3.5 py-2 text-xs font-semibold text-[#1E4D40] transition-colors hover:bg-[#1E4D40] hover:text-white whitespace-nowrap"
                  >
                    <span>Consultar</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Consultation Callout */}
        <section className="mt-12 rounded-2xl border border-[#1E4D40]/12 bg-[#F2EFE9] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-semibold text-[#1B3B48] sm:text-2xl">
                ¿Necesitas coordinar una evaluación inicial con nuestro equipo?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1B3B48]/80">
                Conversa de forma confidencial con nuestra área de orientación para revisar antecedentes y definir la modalidad residencial o ambulatoria más adecuada.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <a
                href={CLINIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hablar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onRequestOrientation()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E4D40] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163B31] whitespace-nowrap"
              >
                <span>Solicitar orientación</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

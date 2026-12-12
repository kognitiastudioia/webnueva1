import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Images,
  Lock,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CLINIC_CONTACT,
  FACILITY_GALLERY,
  FAQ_ITEMS,
  PROCESS_STEPS,
  SPECIALISTS_DATA,
} from '../data/mockData';
import { InquiryRelationship, Specialist } from '../types';
import { CursorGlow } from './CursorGlow';
import { FacilityGalleryModal } from './FacilityGalleryModal';
import { LegalNoticeModal, LegalTab } from './LegalNoticeModal';
import { ResilientImage } from './ResilientImage';
import { SpecialistsTab } from './SpecialistsTab';

interface PublicLandingPageProps {
  onSubmitInquiry: (payload: {
    fullName: string;
    phone: string;
    inquiryFor: InquiryRelationship;
    regionComuna: string;
    message: string;
    recommendedSedeId?: string;
  }) => void;
  onOpenCrm: () => void;
  applicantCount: number;
}

export function PublicLandingPage({
  onSubmitInquiry,
  onOpenCrm,
}: PublicLandingPageProps) {
  const [activeTab, setActiveTab] = useState<'inicio' | 'especialistas'>('inicio');
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab | null>(null);

  // Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryFor, setInquiryFor] = useState<InquiryRelationship>('Por un familiar');
  const [regionComuna, setRegionComuna] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRecordName, setSubmittedRecordName] = useState<string | null>(null);

  useEffect(() => {
    document.title =
      activeTab === 'especialistas'
        ? 'Nuestros Especialistas | Clínica Integral Fortaleza'
        : 'Clínica Integral Fortaleza | Bienestar y Orientación';
  }, [activeTab]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (activeTab !== 'inicio') {
      setActiveTab('inicio');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openSpecialistsTab = () => {
    setMobileMenuOpen(false);
    setActiveTab('especialistas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestSpecialistOrientation = (specialist?: Specialist) => {
    if (specialist) {
      setMessage(
        `Me interesa coordinar una evaluación inicial o recibir orientación junto a ${specialist.name} (${specialist.role}).`
      );
    }
    scrollToSection('contacto');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanRegion = regionComuna.trim();

    if (cleanName.length < 3) {
      setFormError('Por favor, ingresa tu nombre completo para poder contactarte.');
      return;
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setFormError('Ingresa un número de teléfono o WhatsApp válido (mínimo 8 dígitos).');
      return;
    }

    if (cleanRegion.length < 2) {
      setFormError('Indícanos tu región o comuna para poder orientarte mejor.');
      return;
    }

    onSubmitInquiry({
      fullName: cleanName,
      phone: cleanPhone,
      inquiryFor,
      regionComuna: cleanRegion,
      message: message.trim() || 'Solicitud de orientación confidencial desde formulario web.',
      recommendedSedeId: 'la-obra',
    });

    setSubmittedRecordName(cleanName);
    setFullName('');
    setPhone('');
    setRegionComuna('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1B3B48]">
      <CursorGlow />
      {/* 1. Pinned Top Utility Bar + Header */}
      <div className="sticky top-0 z-30">
        <div className="border-b border-[#1E4D40]/12 bg-[#1E4D40] text-[#FAF9F6]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 sm:py-2">
            <p className="hidden font-medium text-[#FAF9F6]/95 md:block">
              Atención confidencial para personas y familias <span aria-hidden="true">•</span> Consultas de todo Chile
            </p>
            <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:gap-4 md:w-auto md:justify-end">
              <a
                href={CLINIC_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-[#FAF9F6] transition-opacity hover:opacity-85 whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{CLINIC_CONTACT.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#15803D] px-2.5 py-1 font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://centrofortaleza-app.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-2.5 py-1 font-medium text-[#FAF9F6] transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ingreso a la App interna</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Zone Header */}
        <header className="border-b border-[#1E4D40]/10 bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('inicio');
            }}
            className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-[#1B3B48] whitespace-nowrap shrink-0 sm:text-lg"
          >
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/logo.png`}
              alt="Logo Clínica Integral Fortaleza"
              className="h-9 w-9 shrink-0 object-contain mix-blend-multiply"
            />
            <span>Clínica Integral Fortaleza</span>
          </a>

          {/* Zone 2: Concise Nav Links */}
          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Navegación principal">
            <a
              href="#nosotros"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('nosotros');
              }}
              className="text-sm font-medium text-[#1B3B48]/80 transition-colors hover:text-[#1E4D40] whitespace-nowrap shrink-0"
            >
              Nosotros
            </a>
            <a
              href="#espacios"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('espacios');
              }}
              className="text-sm font-medium text-[#1B3B48]/80 transition-colors hover:text-[#1E4D40] whitespace-nowrap shrink-0"
            >
              Espacios
            </a>
            <button
              type="button"
              onClick={openSpecialistsTab}
              aria-current={activeTab === 'especialistas' ? 'page' : undefined}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'especialistas'
                  ? 'text-[#1E4D40] underline decoration-[#1E4D40] decoration-2 underline-offset-8'
                  : 'text-[#1B3B48]/80 hover:text-[#1E4D40]'
              }`}
            >
              Especialistas
            </button>
            <a
              href="#proceso"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('proceso');
              }}
              className="text-sm font-medium text-[#1B3B48]/80 transition-colors hover:text-[#1E4D40] whitespace-nowrap shrink-0"
            >
              Proceso
            </a>
            <a
              href="#preguntas"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('preguntas');
              }}
              className="text-sm font-medium text-[#1B3B48]/80 transition-colors hover:text-[#1E4D40] whitespace-nowrap shrink-0"
            >
              Preguntas Frecuentes
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contacto');
              }}
              className="text-sm font-medium text-[#1B3B48]/80 transition-colors hover:text-[#1E4D40] whitespace-nowrap shrink-0"
            >
              Contacto
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contacto')}
              className="hidden rounded-lg bg-[#1E4D40] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#163B31] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Solicitar orientación
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#1E4D40]/10 bg-[#FAF9F6] px-4 py-4 lg:hidden">
            <nav className="flex flex-col space-y-2" aria-label="Navegación móvil">
              <button
                type="button"
                onClick={() => scrollToSection('nosotros')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                Nosotros
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('espacios')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                Espacios
              </button>
              <button
                type="button"
                onClick={openSpecialistsTab}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  activeTab === 'especialistas'
                    ? 'bg-[#1E4D40]/10 text-[#1E4D40]'
                    : 'text-[#1B3B48] hover:bg-[#F2EFE9]'
                }`}
              >
                Nuestros Especialistas
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('proceso')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                Proceso
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('preguntas')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                Preguntas Frecuentes
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                Contacto
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="mt-2 w-full rounded-lg bg-[#1E4D40] px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                Solicitar orientación
              </button>
              <a
                href="https://centrofortaleza-app.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1E4D40]/20 bg-white px-4 py-2.5 text-center text-sm font-medium text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                <Lock className="h-4 w-4 text-[#1E4D40]" aria-hidden="true" />
                <span>Ingreso a la App interna</span>
              </a>
            </nav>
          </div>
        )}
      </header>
      </div>

      {/* 2. Main Content: Especialistas Tab or Public Landing Sections */}
      {activeTab === 'especialistas' ? (
        <SpecialistsTab
          onBackHome={() => scrollToSection('inicio')}
          onRequestOrientation={handleRequestSpecialistOrientation}
        />
      ) : (
        <main>
        <section id="inicio" className="scroll-mt-32 mx-auto max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7 lg:col-span-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#D98A6C]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                  Programa residencial y ambulatorio
                </span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#1B3B48] text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.12 }}
              >
                Acompañamiento residencial y ambulatorio para recuperar el equilibrio y el bienestar
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1B3B48]/80 sm:text-[17px]">
                Orientación confidencial para adultos y sus familias, con evaluación inicial, equipo profesional multidisciplinario y programas residenciales y ambulatorios en espacios diseñados para la tranquilidad.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hablar por WhatsApp ahora</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('espacios')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1E4D40]/30 bg-white px-6 py-3.5 text-sm font-semibold text-[#1E4D40] transition-colors hover:bg-[#1E4D40]/5 whitespace-nowrap"
                >
                  <span>Conocer nuestros espacios</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex justify-center md:col-span-5 md:justify-end md:pt-4 lg:col-span-4">
              <ResilientImage
                src="./src/assets/images/logo.png"
                alt="Logo Clínica Integral Fortaleza"
                fallbackTitle="Clínica Integral Fortaleza"
                className="h-[339.988px] w-[364.988px] object-contain mix-blend-multiply"
              />
            </div>
          </div>

          {/* 3-Column Metrics / Proof Bar */}
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#1E4D40]/12 rounded-xl border border-[#1E4D40]/12 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="px-6 py-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-[#1E4D40] tabular-nums">
                +9 años
              </p>
              <p className="mt-1 text-sm text-[#1B3B48]/80">
                acompañando procesos de bienestar integral con respaldo profesional.
              </p>
            </div>
            <div className="px-6 py-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-[#1E4D40] tabular-nums">
                +500
              </p>
              <p className="mt-1 text-sm text-[#1B3B48]/80">
                personas acompañadas junto a sus familias en todo Chile.
              </p>
            </div>
            <div className="px-6 py-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-[#1E4D40]">
                Espacios
              </p>
              <p className="mt-1 text-sm text-[#1B3B48]/80">
                residenciales rodeados de naturaleza, calma y privacidad.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Sección Nosotros (Misión, Visión y Valores) */}
        <section id="nosotros" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#F2EFE9]/60 py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">Nosotros</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1B3B48] text-balance sm:text-3xl">
                Respaldo clínico con trato humano y cercano
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1B3B48]/80">
                En <strong>Clínica Integral Fortaleza</strong> desarrollamos programas residenciales y ambulatorios con orientación inicial, acompañamiento cercano y entornos cuidadosamente preparados. Atendemos consultas de todo Chile para explicar criterios de ingreso, resolver inquietudes familiares y definir con claridad los próximos pasos.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-[#1E4D40]/12 bg-white p-7">
                <p className="font-mono-tabular text-xs font-medium text-[#D98A6C]">01</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#1B3B48]">Misión</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">
                  Brindar contención, apoyo y orientación mediante un acompañamiento personalizado, ético y profesional, integrando apoyo emocional y herramientas clínicas.
                </p>
              </article>

              <article className="rounded-xl border border-[#1E4D40]/12 bg-white p-7">
                <p className="font-mono-tabular text-xs font-medium text-[#D98A6C]">02</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#1B3B48]">Visión</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">
                  Desarrollar procesos de acompañamiento responsable, con prácticas profesionales, entornos saludables y una relación respetuosa con las personas y sus familias.
                </p>
              </article>

              <article className="rounded-xl border border-[#1E4D40]/12 bg-white p-7">
                <p className="font-mono-tabular text-xs font-medium text-[#D98A6C]">03</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#1B3B48]">Valores</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">
                  Respeto, empatía, compromiso y profesionalismo guían cada decisión y cada vínculo dentro de nuestra clínica.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Sección Espacios Diseñados para Acompañar el Proceso */}
        <section id="espacios" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#FAF9F6] py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                Nuestras instalaciones
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1B3B48] text-balance sm:text-3xl">
                Espacios Diseñados para Acompañar el Proceso
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80 sm:text-base">
                Nuestras instalaciones privilegian la luz natural, las áreas verdes y la serenidad cotidiana, alejándose de la frialdad hospitalaria tradicional.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Single Clickable Facility Photograph */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(true)}
                  aria-label="Abrir galería completa de fotografías de las instalaciones"
                  className="group relative block h-full w-full overflow-hidden rounded-2xl border border-[#1E4D40]/15 bg-[#F2EFE9] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D40]"
                >
                  <div className="aspect-[16/10] h-full w-full overflow-hidden">
                    <ResilientImage
                      src={FACILITY_GALLERY[0].imageUrl}
                      alt={FACILITY_GALLERY[0].imageAlt}
                      fallbackTitle="Instalaciones de Clínica Integral Fortaleza"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 bg-gradient-to-t from-[#1B3B48]/92 via-[#1B3B48]/65 to-transparent p-6 sm:flex-row sm:items-end">
                    <div className="max-w-lg">
                      <p className="font-display text-base font-semibold text-white sm:text-lg">
                        {FACILITY_GALLERY[0].title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FAF9F6]/90 sm:text-sm">
                        {FACILITY_GALLERY[0].description}
                      </p>
                      <p className="mt-2 text-[11px] font-medium text-[#7FC4AE]">
                        Haz clic en la fotografía para desplegar la galería completa ({FACILITY_GALLERY.length} imágenes)
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#1B3B48] shadow-sm transition-colors group-hover:bg-white whitespace-nowrap sm:self-end">
                      <Images className="h-4 w-4 text-[#1E4D40]" aria-hidden="true" />
                      <span>Ver galería</span>
                    </span>
                  </div>
                </button>
              </div>

              {/* Facility Overview Details */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1E4D40]/12 bg-white p-6 sm:p-8 lg:col-span-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1B3B48]">
                    Recorrido por nuestras instalaciones
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">
                    Cada ambiente de <strong>Clínica Integral Fortaleza</strong> fue pensado para ofrecer contención, descanso y privacidad tanto en acompañamiento residencial como en atención ambulatoria.
                  </p>

                  <ul className="mt-5 space-y-3 border-t border-[#1E4D40]/10 pt-5">
                    <li className="flex items-start gap-2.5 text-sm text-[#1B3B48]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                      <span>Extensos prados, palmeras, arboleda y piscina exterior</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-[#1B3B48]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                      <span>Porches techados, terrazas y tinaja de madera al aire libre</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-[#1B3B48]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                      <span>Salones luminosos revestidos en madera con salida al jardín</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-[#1B3B48]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                      <span>Acceso y estacionamiento privado en entorno reservado</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#1E4D40]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setGalleryModalOpen(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4D40] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163B31]"
                  >
                    <Images className="h-4 w-4" aria-hidden="true" />
                    <span>Ver galería completa ({FACILITY_GALLERY.length} fotos)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Nuestros Especialistas en Inicio */}
        <section id="especialistas" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#F2EFE9]/60 py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                  Equipo multidisciplinario
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1B3B48] text-balance sm:text-3xl">
                  Nuestros Especialistas
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80 sm:text-base">
                  Profesionales de psiquiatría, psicología clínica y medicina general que acompañan cada proceso residencial y ambulatorio.
                </p>
              </div>

              <button
                type="button"
                onClick={openSpecialistsTab}
                className="inline-flex items-center gap-2 self-start rounded-lg border border-[#1E4D40]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E4D40] transition-colors hover:bg-[#1E4D40] hover:text-white whitespace-nowrap md:self-auto"
              >
                <span>Ver detalle y filtros del equipo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SPECIALISTS_DATA.map((specialist) => (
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
                    <h3 className="font-display text-lg font-semibold text-[#1B3B48]">
                      {specialist.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#1B3B48]/70">{specialist.role}</p>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#1B3B48]/80">
                      {specialist.bio}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1E4D40]/10 pt-4">
                      <span className="text-[11px] font-medium text-[#1B3B48]/65">
                        {specialist.modality}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRequestSpecialistOrientation(specialist)}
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
          </div>
        </section>

        {/* 5. Sección Proceso en 4 Pasos */}
        <section id="proceso" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#1B3B48] py-16 text-[#FAF9F6] lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D98A6C] uppercase">
                Nuestro método
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white text-balance sm:text-3xl">
                Una Ruta Clara y Confidencial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/80 sm:text-base">
                Sabemos que dar el primer paso genera dudas. Por eso ordenamos cada etapa con transparencia, escucha activa y comunicación permanente con la familia.
              </p>
            </div>

            <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Visual horizontal connector line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-[#FAF9F6]/20 lg:block"
              />

              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-xl border border-white/12 bg-white/5 p-6"
                >
                  <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D98A6C]/50 bg-[#1B3B48] font-mono-tabular text-sm font-semibold text-[#D98A6C]">
                    {step.number}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAF9F6]/80">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Sección Preguntas Frecuentes */}
        <section id="preguntas" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#FAF9F6] py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                  Preguntas frecuentes
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1B3B48] text-balance sm:text-3xl">
                  Estamos para Orientarte
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1B3B48]/80">
                  Respondemos las dudas más habituales sobre el programa residencial, la confidencialidad y el primer contacto desde cualquier región del país.
                </p>
                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D40] underline-offset-4 hover:underline"
                >
                  <span>¿Tienes otra consulta? Escríbenos por WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-xl border border-[#1E4D40]/12 bg-white"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F2EFE9]/50"
                      >
                        <span className="font-display text-base font-semibold text-[#1B3B48]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#1E4D40] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#1E4D40]/10 px-6 py-4">
                          <p className="text-sm leading-relaxed text-[#1B3B48]/85">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Sección Final de Conversión y Contacto */}
        <section id="contacto" className="scroll-mt-32 border-t border-[#1E4D40]/10 bg-[#F2EFE9]/75 py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-[#1E4D40] uppercase">
                  Contacto confidencial
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1B3B48] text-balance sm:text-3xl">
                  Conversemos sobre las alternativas disponibles
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#1B3B48]/80 sm:text-base">
                  Nuestro equipo de orientación recibe tu consulta con reserva absoluta. Podemos conversar hoy mismo por teléfono o WhatsApp para aclarar criterios de evaluación inicial y alternativas según tu región.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E4D40] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163B31] whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Llamar ahora ({CLINIC_CONTACT.phoneDisplay})</span>
                  </a>
                  <a
                    href={CLINIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Hablar por WhatsApp ahora</span>
                  </a>
                </div>

                <div className="mt-7 border-t border-[#1E4D40]/15 pt-6 text-sm text-[#1B3B48]/85">
                  <p className="flex items-start gap-2.5 text-xs text-[#1B3B48]/75">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                    <span>{CLINIC_CONTACT.schedule}</span>
                  </p>
                </div>
              </div>

              {/* Right Column: Lead Conversion Form */}
              <div className="rounded-2xl border border-[#1E4D40]/12 bg-white p-6 sm:p-8 lg:col-span-7">
                <div className="mb-6">
                  <h3 className="font-display text-xl font-semibold text-[#1B3B48]">
                    Formulario de orientación confidencial
                  </h3>
                  <p className="mt-1 text-xs text-[#1B3B48]/70">
                    Completa tus datos y nos comunicaremos contigo de manera reservada a la brevedad.
                  </p>
                </div>

                {submittedRecordName && (
                  <div
                    role="status"
                    className="mb-6 rounded-xl border border-[#15803D]/25 bg-[#15803D]/8 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
                      <div className="flex-1">
                        <p className="font-display text-sm font-semibold text-[#1B3B48]">
                          Solicitud recibida con éxito, {submittedRecordName}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#1B3B48]/80">
                          Tu consulta quedó registrada de forma confidencial en nuestra agenda de orientación inicial. Un profesional de Clínica Integral Fortaleza se pondrá en contacto contigo a la brevedad.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={onOpenCrm}
                            className="text-xs font-semibold text-[#1E4D40] underline underline-offset-4 hover:text-[#163B31]"
                          >
                            Ver ingreso en Gestión de Postulantes →
                          </button>
                          <button
                            type="button"
                            onClick={() => setSubmittedRecordName(null)}
                            className="text-xs text-[#1B3B48]/60 hover:text-[#1B3B48]"
                          >
                            Enviar otra consulta
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="mb-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                  >
                    {formError}
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="block text-xs font-medium text-[#1B3B48]">
                        Nombre completo <span className="text-[#D98A6C]">*</span>
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ej. Carolina Mendoza Soto"
                        className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1B3B48] placeholder:text-[#1B3B48]/40 focus:border-[#1E4D40] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-phone" className="block text-xs font-medium text-[#1B3B48]">
                        Teléfono / WhatsApp <span className="text-[#D98A6C]">*</span>
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+56 9 8765 4321"
                        className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1B3B48] placeholder:text-[#1B3B48]/40 focus:border-[#1E4D40] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-target" className="block text-xs font-medium text-[#1B3B48]">
                        ¿Consultas por ti o por un familiar?
                      </label>
                      <select
                        id="lead-target"
                        value={inquiryFor}
                        onChange={(e) => setInquiryFor(e.target.value as InquiryRelationship)}
                        className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:bg-white focus:outline-none"
                      >
                        <option value="Por un familiar">Por un familiar</option>
                        <option value="Por mí mismo/a">Por mí mismo/a</option>
                        <option value="Por otra persona cercana">Por otra persona cercana</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-region" className="block text-xs font-medium text-[#1B3B48]">
                        Región / Comuna <span className="text-[#D98A6C]">*</span>
                      </label>
                      <input
                        id="lead-region"
                        type="text"
                        required
                        value={regionComuna}
                        onChange={(e) => setRegionComuna(e.target.value)}
                        placeholder="Ej. Providencia, Región Metropolitana"
                        className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1B3B48] placeholder:text-[#1B3B48]/40 focus:border-[#1E4D40] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-message" className="block text-xs font-medium text-[#1B3B48]">
                      Mensaje breve (opcional)
                    </label>
                    <textarea
                      id="lead-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos brevemente en qué podemos orientarte o qué horario prefieres para conversar..."
                      className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1B3B48] placeholder:text-[#1B3B48]/40 focus:border-[#1E4D40] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#1E4D40] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#163B31]"
                  >
                    Solicitar orientación confidencial
                  </button>

                  <p className="flex flex-wrap items-center justify-center gap-1.5 text-center text-[11px] text-[#1B3B48]/65">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                    <span>
                      Tus antecedentes son tratados bajo estricta confidencialidad. Revisa nuestra{' '}
                      <button
                        type="button"
                        onClick={() => setLegalModalTab('privacidad')}
                        className="font-medium text-[#1E4D40] underline underline-offset-2 hover:text-[#163B31]"
                      >
                        Política de privacidad
                      </button>
                      .
                    </span>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* 8. Footer Corporativo */}
      <footer className="border-t border-[#1E4D40]/15 bg-[#1B3B48] text-[#FAF9F6]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-lg font-semibold text-white">
                Clínica Integral Fortaleza
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/75">
                Acompañamiento residencial y ambulatorio integral y orientación confidencial para personas adultas y sus familias, en espacios rodeados de naturaleza en Chile.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-sm font-semibold text-white">Navegación</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#FAF9F6]/75">
                <li>
                  <a
                    href="#nosotros"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('nosotros');
                    }}
                    className="hover:text-white"
                  >
                    Nosotros
                  </a>
                </li>
                <li>
                  <a
                    href="#espacios"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('espacios');
                    }}
                    className="hover:text-white"
                  >
                    Espacios residenciales
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openSpecialistsTab}
                    className="hover:text-white"
                  >
                    Nuestros especialistas
                  </button>
                </li>
                <li>
                  <a
                    href="#proceso"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('proceso');
                    }}
                    className="hover:text-white"
                  >
                    Ruta de acompañamiento
                  </a>
                </li>
                <li>
                  <a
                    href="#preguntas"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('preguntas');
                    }}
                    className="hover:text-white"
                  >
                    Preguntas frecuentes
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('contacto');
                    }}
                    className="hover:text-white"
                  >
                    Solicitar orientación
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display text-sm font-semibold text-white">Contacto directo</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#FAF9F6]/75">
                <li>
                  <a href={CLINIC_CONTACT.phoneHref} className="hover:text-white tabular-nums">
                    Teléfono: {CLINIC_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white tabular-nums"
                  >
                    WhatsApp: {CLINIC_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li className="text-xs text-[#FAF9F6]/60">
                  Atención de consultas de todo Chile
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#FAF9F6]/60 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <p>Esta web es una creación de Studio KognitIA.</p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLegalModalTab('privacidad')}
                  className="text-[#FAF9F6]/75 underline-offset-2 hover:text-white hover:underline"
                >
                  Política de privacidad
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModalTab('condiciones')}
                  className="text-[#FAF9F6]/75 underline-offset-2 hover:text-white hover:underline"
                >
                  Condiciones de orientación
                </button>
              </div>
            </div>
            <a
              href="https://centrofortaleza-app.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 font-medium text-[#FAF9F6] transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ingreso a la App interna</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={CLINIC_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="¿Necesitas orientación? Escríbenos por WhatsApp"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#166534] sm:right-6 sm:bottom-6 sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">¿Necesitas orientación? Escríbenos</span>
        <span className="sm:hidden whitespace-nowrap">¿Necesitas orientación?</span>
      </a>

      {/* Modals */}
      <FacilityGalleryModal
        isOpen={galleryModalOpen}
        photos={FACILITY_GALLERY}
        onClose={() => setGalleryModalOpen(false)}
        onRequestOrientation={() => scrollToSection('contacto')}
      />

      <LegalNoticeModal
        activeTab={legalModalTab}
        onChangeTab={setLegalModalTab}
        onClose={() => setLegalModalTab(null)}
      />
    </div>
  );
}

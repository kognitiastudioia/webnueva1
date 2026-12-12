import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/mockData';

interface WhatsAppSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToForm: () => void;
}

const PRESET_TOPICS = [
  'Solicitar orientación confidencial para un familiar',
  'Consultar disponibilidad de cupos y sedes',
  'Consultar desde otra región de Chile',
  'Agendar evaluación inicial',
];

export function WhatsAppSheet({ isOpen, onClose, onGoToForm }: WhatsAppSheetProps) {
  const [selectedTopic, setSelectedTopic] = useState(PRESET_TOPICS[0]);
  const [extraNote, setExtraNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fullMessage = extraNote.trim()
    ? `Hola, me gustaría ${selectedTopic.toLowerCase()}. ${extraNote.trim()}`
    : `Hola, me gustaría ${selectedTopic.toLowerCase()}.`;

  const whatsappUrl = `https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1B3B48]/50 p-4 backdrop-blur-xs sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#1E4D40]/15 bg-[#FAF9F6] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Canal confidencial de orientación</span>
            </p>
            <h3 id="wa-sheet-title" className="mt-1 font-display text-lg font-semibold text-[#1B3B48]">
              Hablar por WhatsApp ahora
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48] hover:bg-[#1E4D40]/8"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#1B3B48]/75">
          Selecciona el motivo de tu consulta para iniciar una conversación directa y privada con nuestro equipo de orientación.
        </p>

        <div className="mt-4 space-y-2">
          {PRESET_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                selectedTopic === topic
                  ? 'border-[#15803D] bg-[#15803D]/8 text-[#1B3B48]'
                  : 'border-[#1E4D40]/12 bg-white text-[#1B3B48]/80 hover:border-[#1E4D40]/30'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <label htmlFor="wa-extra-note" className="block text-xs font-medium text-[#1B3B48]">
            Mensaje adicional (opcional)
          </label>
          <textarea
            id="wa-extra-note"
            rows={2}
            value={extraNote}
            onChange={(e) => setExtraNote(e.target.value)}
            placeholder="Ej. Consulta desde Valdivia, disponibilidad para esta semana..."
            className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-xs text-[#1B3B48] placeholder:text-[#1B3B48]/40 focus:border-[#1E4D40] focus:outline-none"
          />
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Abrir WhatsApp ({CLINIC_CONTACT.whatsappDisplay})</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-xs font-medium text-[#1B3B48] transition-colors hover:bg-[#F2EFE9]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1E4D40]" aria-hidden="true" />
              <span>Llamar ahora</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToForm();
              }}
              className="rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-xs font-medium text-[#1B3B48] transition-colors hover:bg-[#F2EFE9]"
            >
              Prefiero formulario web
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

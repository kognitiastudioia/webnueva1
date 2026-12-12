import { useEffect } from 'react';
import { FileText, ShieldCheck, X } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/mockData';

export type LegalTab = 'privacidad' | 'condiciones';

interface LegalNoticeModalProps {
  activeTab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export function LegalNoticeModal({
  activeTab,
  onChangeTab,
  onClose,
}: LegalNoticeModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3B48]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1E4D40]/15 bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1E4D40]/12 bg-[#FAF9F6]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            {activeTab === 'privacidad' ? (
              <ShieldCheck className="h-5 w-5 text-[#1E4D40]" aria-hidden="true" />
            ) : (
              <FileText className="h-5 w-5 text-[#1E4D40]" aria-hidden="true" />
            )}
            <h3 id="legal-modal-title" className="font-display text-lg font-semibold text-[#1B3B48]">
              {activeTab === 'privacidad'
                ? 'Política de Privacidad y Confidencialidad'
                : 'Condiciones de Orientación e Información'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar información legal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48] transition-colors hover:bg-[#1E4D40]/10"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#1E4D40]/10 bg-[#F2EFE9]/70 px-6 py-2.5">
          <div className="inline-flex rounded-lg border border-[#1E4D40]/12 bg-white p-1">
            <button
              type="button"
              onClick={() => onChangeTab('privacidad')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'privacidad'
                  ? 'bg-[#1E4D40] text-white'
                  : 'text-[#1B3B48]/80 hover:text-[#1B3B48]'
              }`}
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('condiciones')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'condiciones'
                  ? 'bg-[#1E4D40] text-white'
                  : 'text-[#1B3B48]/80 hover:text-[#1B3B48]'
              }`}
            >
              Condiciones de orientación
            </button>
          </div>
        </div>

        <div className="space-y-4 p-6 text-sm leading-relaxed text-[#1B3B48]/85">
          {activeTab === 'privacidad' ? (
            <>
              <p>
                En <strong>Clínica Integral Fortaleza</strong> resguardamos la privacidad de todas las personas y familias que nos contactan a través de nuestro sitio web, teléfono o WhatsApp, en conformidad con la Ley N° 19.628 sobre Protección de la Vida Privada en Chile.
              </p>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  1. Antecedentes recopilados y finalidad
                </h4>
                <p className="mt-1">
                  Los datos ingresados en el formulario de solicitud de orientación (nombre, teléfono o WhatsApp, relación con la persona consultada, región o comuna y mensaje opcional) se utilizan exclusivamente para responder tu consulta, coordinar una entrevista de evaluación inicial y entregar información sobre nuestros programas residencial y ambulatorio.
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  2. Reserva y no cesión a terceros
                </h4>
                <p className="mt-1">
                  Tus datos personales no se venden, ceden ni comparten con terceros con fines comerciales o publicitarios. El acceso está restringido únicamente al equipo de orientación y coordinación de la clínica.
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  3. Derechos de acceso, rectificación y eliminación
                </h4>
                <p className="mt-1">
                  Puedes solicitar en cualquier momento la revisión, actualización o eliminación de tus datos comunicándote al{' '}
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="font-medium text-[#1E4D40] underline underline-offset-2 tabular-nums"
                  >
                    {CLINIC_CONTACT.phoneDisplay}
                  </a>{' '}
                  o escribiendo directamente por{' '}
                  <a
                    href={CLINIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1E4D40] underline underline-offset-2"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                La información publicada en el sitio web de <strong>Clínica Integral Fortaleza</strong> tiene un carácter orientativo e informativo para personas adultas mayores de 18 años y sus redes de apoyo familiar.
              </p>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  1. Evaluación profesional individualizada
                </h4>
                <p className="mt-1">
                  Toda propuesta de acompañamiento residencial o ambulatorio se define caso a caso tras una evaluación inicial realizada por nuestro equipo profesional, respetando la situación particular de cada persona. No se formulan promesas ni resultados predeterminados.
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  2. Atención programada y no reemplazo de urgencias
                </h4>
                <p className="mt-1">
                  El formulario web y la mensajería de WhatsApp corresponden a canales de orientación programada ({CLINIC_CONTACT.schedule}). Ante una situación de urgencia médica vital, acude al servicio de urgencias más cercano o comunícate con los teléfonos de emergencia locales (SAMU 131).
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#1B3B48]">
                  3. Identificación y contacto directo
                </h4>
                <p className="mt-1">
                  Clínica Integral Fortaleza · Atención de consultas en Chile · Teléfono:{' '}
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="font-medium text-[#1E4D40] underline underline-offset-2 tabular-nums"
                  >
                    {CLINIC_CONTACT.phoneDisplay}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={CLINIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1E4D40] underline underline-offset-2"
                  >
                    WhatsApp directo
                  </a>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

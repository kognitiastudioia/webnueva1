import { DragEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  GripVertical,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { KANBAN_STAGES, SEDES_DATA } from '../data/mockData';
import { Applicant, InquiryRelationship, KanbanStage } from '../types';

interface CrmDashboardProps {
  applicants: Applicant[];
  onUpdateApplicant: (updated: Applicant) => void;
  onAddApplicant: (payload: {
    fullName: string;
    phone: string;
    inquiryFor: InquiryRelationship;
    regionComuna: string;
    message: string;
    recommendedSedeId?: string;
    source?: 'Formulario Web' | 'WhatsApp' | 'Registro Manual';
  }) => void;
  onDeleteApplicant: (id: string) => void;
  onResetDemoData: () => void;
  onBackToPublic: () => void;
}

export function CrmDashboard({
  applicants,
  onUpdateApplicant,
  onAddApplicant,
  onDeleteApplicant,
  onResetDemoData,
  onBackToPublic,
}: CrmDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sedeFilter, setSedeFilter] = useState<string>('todas');
  const [selectedApplicantId, setSelectedApplicantId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<KanbanStage | null>(null);

  // Slide-over draft state
  const [draft, setDraft] = useState<Applicant | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Manual creation modal
  const [showNewModal, setShowNewModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newInquiryFor, setNewInquiryFor] = useState<InquiryRelationship>('Por un familiar');
  const [newRegion, setNewRegion] = useState('');
  const [newSedeId, setNewSedeId] = useState(SEDES_DATA[0].id);
  const [newNotes, setNewNotes] = useState('');

  const selectedApplicant = useMemo(
    () => applicants.find((a) => a.id === selectedApplicantId) || null,
    [applicants, selectedApplicantId]
  );

  useEffect(() => {
    if (selectedApplicant) {
      setDraft({ ...selectedApplicant });
      setSavedNotice(false);
      setConfirmDelete(false);
    } else {
      setDraft(null);
    }
  }, [selectedApplicant]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showNewModal) setShowNewModal(false);
        else if (selectedApplicantId) setSelectedApplicantId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showNewModal, selectedApplicantId]);

  const sedeMap = useMemo(() => {
    const map = new Map<string, string>();
    SEDES_DATA.forEach((s) => map.set(s.id, s.name));
    return map;
  }, []);

  const filteredApplicants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applicants.filter((item) => {
      const matchesSede = sedeFilter === 'todas' || item.recommendedSedeId === sedeFilter;
      if (!matchesSede) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.regionComuna.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q)
      );
    });
  }, [applicants, searchQuery, sedeFilter]);

  // Dynamic KPIs
  const kpis = useMemo(() => {
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const newTodayCount = applicants.filter(
      (a) => a.stage === 'nueva_consulta' || a.createdAt.startsWith(todayPrefix)
    ).length;

    const scheduledEvaluations = applicants.filter(
      (a) => a.stage === 'evaluacion_profesional' || Boolean(a.interviewDate)
    ).length;

    const totalCapacity = SEDES_DATA.reduce((sum, s) => sum + s.totalCapacity, 0);
    const baseOccupiedWithoutDemoActives =
      SEDES_DATA.reduce((sum, s) => sum + s.occupiedSlots, 0) - 2;
    const activeResidentsCount = applicants.filter((a) => a.stage === 'residente_activo').length;
    const availableSlots = Math.max(
      0,
      totalCapacity - (baseOccupiedWithoutDemoActives + activeResidentsCount)
    );

    return {
      newTodayCount,
      scheduledEvaluations,
      availableSlots,
      activeResidentsCount,
    };
  }, [applicants]);

  const handleStageChange = (applicant: Applicant, newStage: KanbanStage) => {
    if (applicant.stage === newStage) return;
    onUpdateApplicant({ ...applicant, stage: newStage });
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, stageId: KanbanStage) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverStage !== stageId) {
      setDragOverStage(stageId);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetStage: KanbanStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedId;
    setDraggedId(null);
    setDragOverStage(null);
    if (!id) return;
    const found = applicants.find((a) => a.id === id);
    if (found && found.stage !== targetStage) {
      onUpdateApplicant({ ...found, stage: targetStage });
    }
  };

  const handleSaveDrawer = (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    onUpdateApplicant(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleCreateManual = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    onAddApplicant({
      fullName: newName.trim(),
      phone: newPhone.trim(),
      inquiryFor: newInquiryFor,
      regionComuna: newRegion.trim() || 'Región Metropolitana',
      message: newNotes.trim() || 'Consulta ingresada manualmente por equipo de orientación.',
      recommendedSedeId: newSedeId,
      source: 'Registro Manual',
    });
    setNewName('');
    setNewPhone('');
    setNewRegion('');
    setNewNotes('');
    setShowNewModal(false);
  };

  const formatShortDate = (iso: string) => {
    if (!iso) return 'Sin fecha';
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return iso;
    return parsed.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' });
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#1B3B48]">
      {/* CRM Top Workspace Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E4D40]/12 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4D40]/20 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#1B3B48] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver al sitio público</span>
            </button>
            <span className="hidden text-[#1B3B48]/25 sm:inline" aria-hidden="true">
              /
            </span>
            <div className="hidden sm:block">
              <p className="font-display text-sm font-semibold text-[#1B3B48]">
                Clínica Integral Fortaleza · Gestión de Postulantes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onResetDemoData}
              title="Restablecer datos iniciales de demostración"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4D40]/15 bg-white px-3 py-2 text-xs font-medium text-[#1B3B48]/80 transition-colors hover:bg-[#FAF9F6] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Restablecer demo</span>
            </button>
            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E4D40] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163B31] whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Nueva consulta</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        {/* Top KPI Strip */}
        <section aria-label="Indicadores operativos" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#1B3B48]/65">Consultas nuevas hoy</p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#1B3B48] tabular-nums">
              {kpis.newTodayCount}
            </p>
            <p className="mt-1 text-[11px] text-[#1E4D40]">Sincronizadas desde web y WhatsApp</p>
          </div>

          <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#1B3B48]/65">Evaluaciones agendadas</p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#1B3B48] tabular-nums">
              {kpis.scheduledEvaluations}
            </p>
            <p className="mt-1 text-[11px] text-[#1B3B48]/65">Entrevistas y revisión clínica</p>
          </div>

          <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#1B3B48]/65">Cupos residenciales disponibles</p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#1E4D40] tabular-nums">
              {kpis.availableSlots}
            </p>
            <p className="mt-1 text-[11px] text-[#1B3B48]/65">Distribuidos en 5 sedes activas</p>
          </div>

          <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#1B3B48]/65">Ingresos del mes</p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#1B3B48] tabular-nums">
              {kpis.activeResidentsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#1B3B48]/65">Personas acompañadas actualmente</p>
          </div>
        </section>

        {/* Search & Filter Toolbar */}
        <section className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#1E4D40]/12 bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#1B3B48]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, código, comuna o teléfono..."
              aria-label="Buscar postulantes"
              className="w-full rounded-lg border border-[#1E4D40]/18 bg-[#FAF9F6] py-2 pr-3 pl-9 text-xs text-[#1B3B48] placeholder:text-[#1B3B48]/45 focus:border-[#1E4D40] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="crm-sede-filter" className="text-xs font-medium text-[#1B3B48]/70">
              Sede recomendada:
            </label>
            <select
              id="crm-sede-filter"
              value={sedeFilter}
              onChange={(e) => setSedeFilter(e.target.value)}
              className="rounded-lg border border-[#1E4D40]/18 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
            >
              <option value="todas">Todas las sedes</option>
              {SEDES_DATA.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* 5-Column Kanban Board */}
        <section aria-label="Tablero Kanban de seguimiento" className="mt-6 overflow-x-auto pb-4">
          <div className="grid min-w-[1180px] grid-cols-5 gap-4">
            {KANBAN_STAGES.map((stage) => {
              const items = filteredApplicants.filter((a) => a.stage === stage.id);
              const isDropActive = dragOverStage === stage.id;

              return (
                <div
                  key={stage.id}
                  onDragOver={(e) => handleDragOver(e, stage.id)}
                  onDragLeave={() => setDragOverStage(null)}
                  onDrop={(e) => handleDrop(e, stage.id)}
                  className={`flex min-h-[520px] flex-col rounded-xl border p-3 transition-colors ${
                    isDropActive
                      ? 'border-[#1E4D40] bg-[#1E4D40]/6'
                      : 'border-[#1E4D40]/12 bg-[#FAF9F6]'
                  }`}
                >
                  <div className="mb-3 flex items-start justify-between gap-2 border-b border-[#1E4D40]/10 pb-2.5">
                    <div>
                      <h2 className="font-display text-xs font-semibold text-[#1B3B48]">
                        {stage.title}
                      </h2>
                      <p className="mt-0.5 text-[11px] text-[#1B3B48]/60">{stage.description}</p>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#1E4D40]">
                      {items.length}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3">
                    {items.length === 0 ? (
                      <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-[#1E4D40]/15 p-4 text-center">
                        <p className="text-xs text-[#1B3B48]/55">Sin postulantes en esta etapa</p>
                      </div>
                    ) : (
                      items.map((applicant) => (
                        <div
                          key={applicant.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, applicant.id)}
                          onDragEnd={() => {
                            setDraggedId(null);
                            setDragOverStage(null);
                          }}
                          onClick={() => setSelectedApplicantId(applicant.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedApplicantId(applicant.id);
                            }
                          }}
                          className={`group cursor-pointer rounded-lg border border-[#1E4D40]/14 bg-white p-3.5 text-left transition-colors hover:border-[#1E4D40]/40 ${
                            draggedId === applicant.id ? 'opacity-50' : ''
                          }`}
                        >
                          {/* Unboxed clean metadata header */}
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#1B3B48]/60">
                            <span className="font-mono-tabular font-medium text-[#1E4D40]">
                              {applicant.code} · {applicant.source}
                            </span>
                            <GripVertical
                              className="h-3.5 w-3.5 shrink-0 text-[#1B3B48]/30 group-hover:text-[#1B3B48]/60"
                              aria-hidden="true"
                            />
                          </div>

                          <h3 className="mt-1.5 font-display text-sm font-semibold text-[#1B3B48]">
                            {applicant.fullName}
                          </h3>

                          <p className="mt-1 text-xs text-[#1B3B48]/75">
                            {applicant.inquiryFor} · {applicant.regionComuna}
                          </p>

                          <div className="mt-2.5 space-y-1 text-[11px] text-[#1B3B48]/70">
                            <p className="flex items-center gap-1.5 tabular-nums">
                              <Phone className="h-3 w-3 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                              <span>{applicant.phone}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <MapPin className="h-3 w-3 shrink-0 text-[#1E4D40]" aria-hidden="true" />
                              <span>
                                {sedeMap.get(applicant.recommendedSedeId) || 'Por definir'}
                              </span>
                            </p>
                            {applicant.interviewDate && (
                              <p className="flex items-center gap-1.5 text-[#1E4D40] tabular-nums">
                                <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>Entrevista: {formatShortDate(applicant.interviewDate)}</span>
                              </p>
                            )}
                          </div>

                          {/* Quick Stage Switcher */}
                          <div
                            className="mt-3 border-t border-[#1E4D40]/10 pt-2.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <label
                              htmlFor={`stage-select-${applicant.id}`}
                              className="sr-only"
                            >
                              Cambiar etapa de {applicant.fullName}
                            </label>
                            <select
                              id={`stage-select-${applicant.id}`}
                              value={applicant.stage}
                              onChange={(e) =>
                                handleStageChange(applicant, e.target.value as KanbanStage)
                              }
                              className="w-full rounded-md border border-[#1E4D40]/15 bg-[#FAF9F6] px-2 py-1 text-[11px] font-medium text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                            >
                              {KANBAN_STAGES.map((st) => (
                                <option key={st.id} value={st.id}>
                                  {st.shortLabel}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Slide-over Applicant Detail Drawer */}
      {draft && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1B3B48]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-applicant-title"
          onClick={() => setSelectedApplicantId(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#1E4D40]/15 bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1E4D40]/12 bg-white px-6 py-4">
              <div>
                <p className="font-mono-tabular text-xs font-medium text-[#1E4D40]">
                  {draft.code} · {draft.source} · {formatShortDate(draft.createdAt)}
                </p>
                <h2
                  id="drawer-applicant-title"
                  className="mt-0.5 font-display text-lg font-semibold text-[#1B3B48]"
                >
                  {draft.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplicantId(null)}
                aria-label="Cerrar ficha del postulante"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48] hover:bg-[#F2EFE9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDrawer} className="flex flex-1 flex-col gap-5 p-6">
              <div className="rounded-xl border border-[#1E4D40]/12 bg-white p-4">
                <p className="text-xs font-semibold text-[#1B3B48]">Antecedentes iniciales</p>
                <div className="mt-2 space-y-1.5 text-xs text-[#1B3B48]/80">
                  <p>
                    <strong className="font-medium text-[#1B3B48]">Motivo / Tipo:</strong>{' '}
                    {draft.inquiryFor}
                  </p>
                  <p className="tabular-nums">
                    <strong className="font-medium text-[#1B3B48]">Teléfono directo:</strong>{' '}
                    {draft.phone}
                  </p>
                  <p>
                    <strong className="font-medium text-[#1B3B48]">Región / Comuna:</strong>{' '}
                    {draft.regionComuna}
                  </p>
                  <p className="pt-1 leading-relaxed text-[#1B3B48]/85">
                    <strong className="font-medium text-[#1B3B48]">Mensaje recibido:</strong>{' '}
                    “{draft.message}”
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="drawer-stage" className="block text-xs font-medium text-[#1B3B48]">
                  Estado en el flujo de acompañamiento
                </label>
                <select
                  id="drawer-stage"
                  value={draft.stage}
                  onChange={(e) => setDraft({ ...draft, stage: e.target.value as KanbanStage })}
                  className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3.5 py-2.5 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                >
                  {KANBAN_STAGES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="drawer-sede" className="block text-xs font-medium text-[#1B3B48]">
                    Sede recomendada
                  </label>
                  <select
                    id="drawer-sede"
                    value={draft.recommendedSedeId}
                    onChange={(e) => setDraft({ ...draft, recommendedSedeId: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2.5 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  >
                    {SEDES_DATA.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="drawer-interview"
                    className="block text-xs font-medium text-[#1B3B48]"
                  >
                    Fecha de entrevista / evaluación
                  </label>
                  <input
                    id="drawer-interview"
                    type="datetime-local"
                    value={draft.interviewDate}
                    onChange={(e) => setDraft({ ...draft, interviewDate: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="drawer-family-name"
                    className="block text-xs font-medium text-[#1B3B48]"
                  >
                    Familiar responsable
                  </label>
                  <input
                    id="drawer-family-name"
                    type="text"
                    value={draft.familyContactName}
                    onChange={(e) => setDraft({ ...draft, familyContactName: e.target.value })}
                    placeholder="Nombre y vínculo"
                    className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2.5 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-family-phone"
                    className="block text-xs font-medium text-[#1B3B48]"
                  >
                    Teléfono familiar responsable
                  </label>
                  <input
                    id="drawer-family-phone"
                    type="tel"
                    value={draft.familyContactPhone}
                    onChange={(e) => setDraft({ ...draft, familyContactPhone: e.target.value })}
                    placeholder="+56 9 ..."
                    className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2.5 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="drawer-notes" className="block text-xs font-medium text-[#1B3B48]">
                  Notas clínicas y administrativas
                </label>
                <textarea
                  id="drawer-notes"
                  rows={5}
                  value={draft.notes}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  placeholder="Registra observaciones de orientación inicial, acuerdos familiares y seguimiento..."
                  className="mt-1.5 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                />
              </div>

              {savedNotice && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-[#15803D]/25 bg-[#15803D]/10 px-3.5 py-2.5 text-xs font-medium text-[#15803D]"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Ficha actualizada correctamente.</span>
                </div>
              )}

              <div className="mt-auto flex flex-col gap-3 border-t border-[#1E4D40]/12 pt-4">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4D40] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163B31]"
                >
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Guardar cambios de ficha</span>
                </button>

                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Archivar / eliminar registro</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2">
                    <span className="text-xs font-medium text-red-800">¿Confirmar eliminación?</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded px-2.5 py-1 text-xs font-medium text-[#1B3B48] hover:bg-white"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteApplicant(draft.id);
                          setSelectedApplicantId(null);
                        }}
                        className="rounded bg-red-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-800"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Manual Inquiry Modal */}
      {showNewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B3B48]/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-applicant-title"
          onClick={() => setShowNewModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#1E4D40]/15 bg-[#FAF9F6] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="new-applicant-title" className="font-display text-lg font-semibold text-[#1B3B48]">
                Registrar nueva consulta
              </h2>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="Cerrar modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E4D40]/15 text-[#1B3B48]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateManual} className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="manual-name" className="block text-xs font-medium text-[#1B3B48]">
                  Nombre completo
                </label>
                <input
                  id="manual-name"
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="manual-phone" className="block text-xs font-medium text-[#1B3B48]">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="manual-phone"
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+56 9 ..."
                    className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="manual-for" className="block text-xs font-medium text-[#1B3B48]">
                    Consulta por
                  </label>
                  <select
                    id="manual-for"
                    value={newInquiryFor}
                    onChange={(e) => setNewInquiryFor(e.target.value as InquiryRelationship)}
                    className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  >
                    <option value="Por un familiar">Por un familiar</option>
                    <option value="Por mí mismo/a">Por mí mismo/a</option>
                    <option value="Por otra persona cercana">Por otra persona cercana</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="manual-region" className="block text-xs font-medium text-[#1B3B48]">
                    Región / Comuna
                  </label>
                  <input
                    id="manual-region"
                    type="text"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    placeholder="Ej. Las Condes, RM"
                    className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="manual-sede" className="block text-xs font-medium text-[#1B3B48]">
                    Sede sugerida
                  </label>
                  <select
                    id="manual-sede"
                    value={newSedeId}
                    onChange={(e) => setNewSedeId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                  >
                    {SEDES_DATA.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="manual-notes" className="block text-xs font-medium text-[#1B3B48]">
                  Observación breve
                </label>
                <textarea
                  id="manual-notes"
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#1E4D40]/20 bg-white px-3 py-2 text-sm text-[#1B3B48] focus:border-[#1E4D40] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="rounded-lg border border-[#1E4D40]/15 bg-white px-4 py-2 text-xs font-medium text-[#1B3B48]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1E4D40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163B31]"
                >
                  Guardar en tablero
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

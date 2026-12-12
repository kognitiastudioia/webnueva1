import { useEffect, useState } from 'react';
import { CrmDashboard } from './components/CrmDashboard';
import { PublicLandingPage } from './components/PublicLandingPage';
import { INITIAL_APPLICANTS } from './data/mockData';
import { Applicant, InquiryRelationship } from './types';

const STORAGE_KEY = 'cif_applicants_v1';

export default function App() {
  const [viewMode, setViewMode] = useState<'public' | 'crm'>('public');
  const [applicants, setApplicants] = useState<Applicant[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as Applicant[];
        }
      }
    } catch {
      // Fallback to seeded applicants if storage is unavailable
    }
    return INITIAL_APPLICANTS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applicants));
    } catch {
      // Ignore storage quota errors
    }
  }, [applicants]);

  const handleAddApplicant = (payload: {
    fullName: string;
    phone: string;
    inquiryFor: InquiryRelationship;
    regionComuna: string;
    message: string;
    recommendedSedeId?: string;
    source?: 'Formulario Web' | 'WhatsApp' | 'Registro Manual';
  }) => {
    const nextCodeNumber = 2403 + applicants.length;
    const newEntry: Applicant = {
      id: `app-${Date.now()}`,
      code: `CIF-${nextCodeNumber}`,
      fullName: payload.fullName,
      phone: payload.phone,
      inquiryFor: payload.inquiryFor,
      regionComuna: payload.regionComuna,
      message: payload.message,
      stage: 'nueva_consulta',
      createdAt: new Date().toISOString(),
      source: payload.source || 'Formulario Web',
      recommendedSedeId: payload.recommendedSedeId || 'la-obra',
      familyContactName: payload.inquiryFor === 'Por un familiar' ? `${payload.fullName} (Contacto inicial)` : '',
      familyContactPhone: payload.phone,
      interviewDate: '',
      notes:
        payload.source === 'Registro Manual'
          ? payload.message
          : 'Ingresado automáticamente desde formulario de orientación confidencial.',
    };

    setApplicants((prev) => [newEntry, ...prev]);
  };

  const handleUpdateApplicant = (updated: Applicant) => {
    setApplicants((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const handleDeleteApplicant = (id: string) => {
    setApplicants((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDemoData = () => {
    setApplicants(INITIAL_APPLICANTS);
  };

  const switchView = (mode: 'public' | 'crm') => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewMode === 'crm') {
    return (
      <CrmDashboard
        applicants={applicants}
        onUpdateApplicant={handleUpdateApplicant}
        onAddApplicant={handleAddApplicant}
        onDeleteApplicant={handleDeleteApplicant}
        onResetDemoData={handleResetDemoData}
        onBackToPublic={() => switchView('public')}
      />
    );
  }

  return (
    <PublicLandingPage
      onSubmitInquiry={handleAddApplicant}
      onOpenCrm={() => switchView('crm')}
      applicantCount={applicants.length}
    />
  );
}

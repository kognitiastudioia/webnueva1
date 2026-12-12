export type RegionFilter = 'Todas' | 'Región Metropolitana' | 'Otras Regiones';

export type SedeRegionCategory = 'Región Metropolitana' | 'Otras Regiones';

export interface Sede {
  id: string;
  name: string;
  regionCategory: SedeRegionCategory;
  locationLabel: string;
  commune: string;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  totalCapacity: number;
  occupiedSlots: number;
  greenAreas: string[];
  restZones: string[];
  dailyCoexistence: string[];
  highlights: {
    surface: string;
    gardenArea: string;
    environment: string;
  };
}

export type KanbanStage =
  | 'nueva_consulta'
  | 'orientacion_realizada'
  | 'evaluacion_profesional'
  | 'propuesta_enviada'
  | 'residente_activo';

export type InquiryRelationship = 'Por mí mismo/a' | 'Por un familiar' | 'Por otra persona cercana';

export interface Applicant {
  id: string;
  code: string;
  fullName: string;
  phone: string;
  inquiryFor: InquiryRelationship;
  regionComuna: string;
  message: string;
  stage: KanbanStage;
  createdAt: string;
  source: 'Formulario Web' | 'WhatsApp' | 'Registro Manual';
  recommendedSedeId: string;
  familyContactName: string;
  familyContactPhone: string;
  interviewDate: string;
  notes: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type SpecialistCategory =
  | 'Todos'
  | 'Medicina y Psiquiatría'
  | 'Psicología y Familia';

export interface Specialist {
  id: string;
  name: string;
  role: string;
  category: Exclude<SpecialistCategory, 'Todos'>;
  experienceYears: number;
  modality: string;
  imageUrl: string;
  imageAlt: string;
  bio: string;
  focusAreas: string[];
}

export interface FacilityPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
}



import type { CaseStudiesSectionData, Language } from '../types/dossier';

export const projectsData: Record<Language, CaseStudiesSectionData> = {
  es: {
    eyebrow: '01 // CASOS DE ESTUDIO Y ARQUITECTURA',
    heading: 'Proyectos y Decisiones Técnicas',
    intro:
      'Selección de sistemas reales donde resolví cuellos de botella de producto, arquitectura de datos y modelado interoperable.',
    architectureLabel: 'Flujo de Arquitectura',
    problemLabel: 'Problema',
    solutionLabel: 'Arquitectura y Ejecución',
    projects: [
      {
        id: 'posthog-analytics',
        code: 'CASE_01 // PRODUCT_TELEMETRY',
        status: 'shipped',
        statusLabel: 'Entregado en 30 días · Propiedad Privada',
        title: 'Product Engagement & Analytics Pipeline',
        roleContext: 'Full Stack Developer · Freelance (2023 – Presente)',
        problem:
          'El equipo necesitaba validar métricas reales de retención y uso en menos de 30 días para definir el roadmap, pero los recursos de backend estaban bloqueados.',
        solution:
          'Investigué, diseñé e instrumenté de forma autónoma un pipeline de analítica de producto con PostHog directamente sobre el frontend en React y TypeScript.',
        architectureFlow: [
          'React / TS UI Events',
          'PostHog SDK (Custom Autocapture + Funnels)',
          'Cohorts & Retention Dashboards',
          'Roadmap Decisions (30d)',
        ],
        highlights: [
          'Desbloqueo total de decisiones de producto sin depender del sprint de backend.',
          'Instrumentación tipada de eventos críticos de conversión y abandono.',
        ],
        stack: ['React', 'TypeScript', 'PostHog', 'Product Analytics', 'Event Tracking'],
        links: [
          {
            label: 'Arquitectura Privada (Sin Repo Público)',
            href: '#how-i-work',
            type: 'architecture',
          },
        ],
      },
{
        id: 'interoperable-sleep-monitor',
        code: 'CASE_02 // CLINICAL_TELEMETRY_RFC',
        status: 'blueprint',
        statusLabel: 'Architecture Blueprint · Roadmap en Ejecución',
        title: 'Monitor de Sueño Interoperable — Telemetría HL7 FHIR',
        roleContext: 'Ingeniera Biomédica & Full Stack Architect · HealthTech Lab',
        problem:
          'Los datos polisomnográficos y series temporales biomédicas suelen quedar atrapados en formatos propietarios o CSV planos sin contexto clínico estandarizado.',
        solution:
          'Diseño de un pipeline vertical de telemetría que transforma registros de PhysioNet Sleep-EDF en recursos fhir4.Observation con códigos LOINC, emitidos vía WebSockets hacia PostgreSQL (JSONB) y un inspector clínico en React.',
        architectureFlow: [
          'PhysioNet CSV',
          'TS Transform (FHIR Observation + LOINC)',
          'WebSockets + PostgreSQL JSONB',
          'React Series & FHIR Inspector',
        ],
        highlights: [
          'Detección de microdespertares mediante cambios en frecuencia cardíaca y movimiento.',
          'Inspector en vivo del payload JSON FHIR R4 junto a gráficas de series temporales.',
        ],
        stack: ['TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL (JSONB)', 'HL7 FHIR R4', 'LOINC', 'React'],
        links: [
          {
            label: 'Arquitectura en Fase de Diseño (4-Week Sprint)',
            href: '#how-i-work',
            type: 'architecture',
          },
        ],
      },
      {
        id: 'pet-health-tracker',
        code: 'CASE_03 // HL7_FHIR_R4',
        status: 'building',
        statusLabel: 'In Progress / Building Now',
        title: 'Pet Health Tracker — Historial Clínico Interoperable',
        roleContext: 'Arquitecta & Full Stack Developer · Proyecto Insignia',
        problem:
          'Los registros veterinarios y de vacunación suelen vivir aislados en libretas físicas, sin trazabilidad longitudinal ni estándares de intercambio de datos.',
        solution:
          'Arquitectando un sistema longitudinal que modela mascotas, veterinarios, signos vitales e inmunizaciones bajo recursos estándar HL7 FHIR R4 (Patient, Practitioner, Observation).',
        highlights: [
          'Políticas Row Level Security (RLS) en PostgreSQL/Supabase para aislamiento de datos.',
          'Backend ligero y tipado con Hono + validación estricta de payloads en Zod.',
        ],
        stack: ['TypeScript', 'Hono', 'PostgreSQL', 'Supabase (RLS)', 'Zod', 'HL7 FHIR R4'],
        links: [
          {
            label: 'Explorar Repositorio Activo',
            href: 'https://github.com/pet-health-tracker',
            type: 'repo',
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: '01 // TECHNICAL CASE STUDIES',
    heading: 'Projects & Engineering Decisions',
    intro:
      'Selected systems where I resolved product bottlenecks, enforced relational data security, and modeled interoperable health workflows.',
    architectureLabel: 'Architecture Flow',
    problemLabel: 'Problem',
    solutionLabel: 'Architecture & Execution',
    projects: [
      {
        id: 'posthog-analytics',
        code: 'CASE_01 // PRODUCT_TELEMETRY',
        status: 'shipped',
        statusLabel: 'Shipped in 30 Days · Private Codebase',
        title: 'Product Engagement & Analytics Pipeline',
        roleContext: 'Full Stack Developer · Freelance (2023 – Present)',
        problem:
          'Product stakeholders needed reliable engagement and retention metrics within a 30-day validation deadline while backend engineering capacity was bottlenecked.',
        solution:
          'Independently researched, instrumented, and shipped a PostHog analytics pipeline directly across the React/TypeScript frontend.',
        architectureFlow: [
          'React / TS UI Events',
          'PostHog SDK (Typed Events & Funnels)',
          'Retention & Cohort Views',
          '30-Day Roadmap Unblocked',
        ],
        highlights: [
          'Unblocked critical roadmap decisions on schedule without backend dependencies.',
          'Implemented typed event tracking across core onboarding and drop-off points.',
        ],
        stack: ['React', 'TypeScript', 'PostHog', 'Product Analytics', 'Event Tracking'],
        links: [
          {
            label: 'Private Client System (Architecture View)',
            href: '#how-i-work',
            type: 'architecture',
          },
        ],
      },
{
        id: 'interoperable-sleep-monitor',
        code: 'CASE_02 // CLINICAL_TELEMETRY_RFC',
        status: 'blueprint',
        statusLabel: 'Architecture Blueprint · Active Roadmap',
        title: 'Interoperable Sleep Monitor — HL7 FHIR Telemetry',
        roleContext: 'Biomedical Engineer & Full Stack Architect · HealthTech Lab',
        problem:
          'Polysomnography and physiological time-series signals are often trapped in proprietary formats or flat CSV files lacking standardized clinical semantics.',
        solution:
          'Designing a vertical telemetry pipeline that maps PhysioNet Sleep-EDF signals into LOINC-coded fhir4.Observation payloads, streaming via WebSockets into PostgreSQL (JSONB) and a live React clinical inspector.',
        architectureFlow: [
          'PhysioNet CSV',
          'TS Mapper (FHIR Observation + LOINC)',
          'WebSockets + PostgreSQL JSONB',
          'React Time-Series & FHIR Inspector',
        ],
        highlights: [
          'Micro-arousal detection driven by abrupt heart-rate and movement shifts.',
          'Side-by-side live HL7 FHIR R4 JSON inspector paired with real-time charting.',
        ],
        stack: ['TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL (JSONB)', 'HL7 FHIR R4', 'LOINC', 'React'],
        links: [
          {
            label: 'Architecture Blueprint (4-Week Vertical Slice)',
            href: '#how-i-work',
            type: 'architecture',
          },
        ],
      },
      {
        id: 'pet-health-tracker',
        code: 'CASE_03 // HL7_FHIR_R4',
        status: 'building',
        statusLabel: 'In Progress / Building Now',
        title: 'Pet Health Tracker — Interoperable Clinical Records',
        roleContext: 'Architect & Full Stack Developer · Flagship Project',
        problem:
          'Veterinary and immunization histories are commonly fragmented across paper records without longitudinal tracking or standardized clinical schemas.',
        solution:
          'Architecting a longitudinal health tracker modeling pets, veterinarians, vitals, and immunizations after HL7 FHIR R4 resources (Patient, Practitioner, Observation).',
        highlights: [
          'PostgreSQL Row Level Security (RLS) policies in Supabase for strict data privacy.',
          'Typed Hono API endpoints paired with runtime schema validation using Zod.',
        ],
        stack: ['TypeScript', 'Hono', 'PostgreSQL', 'Supabase (RLS)', 'Zod', 'HL7 FHIR R4'],
        links: [
          {
            label: 'View Active Repository',
            href: 'https://github.com/pet-health-tracker',
            type: 'repo',
          },
        ],
      },
    ],
  },
};

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'entrenamientos', label: 'Entrenamientos' },
  { id: 'instalaciones', label: 'Instalaciones' },
  { id: 'membresias', label: 'Membresías' },
] as const;

export type SectionId = (typeof NAV_LINKS)[number]['id'];

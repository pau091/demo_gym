export type PlanId = 'start' | 'pro' | 'elite';

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  price: number;
  features: string[];
  featured?: boolean;
}

/** Planes ficticios para la demo (precios en pesos colombianos). */
export const PLANS: Plan[] = [
  {
    id: 'start',
    name: 'START',
    tagline: 'Para dar el primer paso con método.',
    price: 70000,
    features: ['Zona de musculación', 'Zona cardiovascular', 'Acceso básico'],
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Todo STRONGEST, sin límites de horario.',
    price: 110000,
    features: ['Acceso completo', 'Clases grupales', 'Valoración física'],
    featured: true,
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Un equipo trabajando por tus resultados.',
    price: 180000,
    features: ['Acceso completo', 'Entrenamiento personalizado', 'Seguimiento de progreso'],
  },
];

export const formatCOP = (value: number) => `$${new Intl.NumberFormat('es-CO').format(value)}`;

export const getPlan = (id: PlanId) => PLANS.find((p) => p.id === id) ?? PLANS[1];

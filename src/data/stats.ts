export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/** Cifras ficticias de ejemplo para la demo. */
export const STATS: Stat[] = [
  { value: 1200, suffix: 'm²', label: 'de entrenamiento' },
  { value: 50, suffix: '+', label: 'máquinas especializadas' },
  { value: 15, label: 'entrenadores certificados' },
];

import musculacion from '../assets/training/musculacion.webp';
import funcional from '../assets/training/funcional.webp';
import cardio from '../assets/training/cardio.webp';
import boxeo from '../assets/training/boxeo.webp';

export interface Discipline {
  id: string;
  number: string;
  title: string;
  motto: string;
  description: string;
  tags: string[];
  image: string;
  /** Punto focal de la foto (object-position). */
  focus: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    id: 'musculacion',
    number: '01',
    title: 'Musculación',
    motto: 'Build the frame.',
    description:
      'Fuerza máxima e hipertrofia con programación por bloques, racks de potencia y peso libre hasta 60 kg por mancuerna.',
    tags: ['Fuerza', 'Hipertrofia', 'Peso libre'],
    image: musculacion,
    focus: '55% 40%',
  },
  {
    id: 'funcional',
    number: '02',
    title: 'Entrenamiento funcional',
    motto: 'Move with power.',
    description:
      'Circuitos de potencia, movilidad y resistencia con cuerdas, trineos y kettlebells. Rendimiento que se nota fuera del gimnasio.',
    tags: ['Potencia', 'Movilidad', 'Circuitos'],
    image: funcional,
    focus: '72% 60%',
  },
  {
    id: 'cardio',
    number: '03',
    title: 'Cardio',
    motto: 'Outlast everyone.',
    description:
      'Caminadoras, remos y bicicletas de aire para construir un motor que no se apaga y recuperarte más rápido.',
    tags: ['Resistencia', 'Intervalos', 'Recuperación'],
    image: cardio,
    focus: '38% 50%',
  },
  {
    id: 'boxeo',
    number: '04',
    title: 'Boxeo',
    motto: 'Strike first.',
    description:
      'Técnica, reflejos y acondicionamiento en ring y sacos pesados, guiado por entrenadores certificados.',
    tags: ['Técnica', 'Reflejos', 'Cardio de combate'],
    image: boxeo,
    focus: '62% 40%',
  },
];

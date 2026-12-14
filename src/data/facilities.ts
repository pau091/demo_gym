import musculacion from '../assets/facilities/zona-musculacion.webp';
import musculacionSm from '../assets/facilities/zona-musculacion-sm.webp';
import cardio from '../assets/facilities/zona-cardio.webp';
import cardioSm from '../assets/facilities/zona-cardio-sm.webp';
import funcional from '../assets/facilities/zona-funcional.webp';
import funcionalSm from '../assets/facilities/zona-funcional-sm.webp';
import equipamiento from '../assets/facilities/equipamiento.webp';
import equipamientoSm from '../assets/facilities/equipamiento-sm.webp';

export interface Facility {
  id: string;
  number: string;
  title: string;
  description: string;
  specs: string[];
  image: string;
  imageSm: string;
  focus: string;
}

export const FACILITIES: Facility[] = [
  {
    id: 'zona-musculacion',
    number: '01',
    title: 'Zona de musculación',
    description: 'Una nave industrial dedicada al peso libre: racks de potencia, plataformas y bancos de competencia.',
    specs: ['420 m²', '12 racks', 'Plataformas olímpicas'],
    image: musculacion,
    imageSm: musculacionSm,
    focus: '50% 55%',
  },
  {
    id: 'zona-cardio',
    number: '02',
    title: 'Zona cardiovascular',
    description: 'Treinta equipos de última generación frente a la ciudad, con monitoreo de frecuencia cardiaca.',
    specs: ['30 equipos', 'Vista panorámica', 'Monitoreo HR'],
    image: cardio,
    imageSm: cardioSm,
    focus: '40% 60%',
  },
  {
    id: 'zona-funcional',
    number: '03',
    title: 'Zona funcional',
    description: 'Rigs modulares, pista de arrastre de 25 metros y espacio abierto para circuitos de alta intensidad.',
    specs: ['Rigs modulares', 'Pista de 25 m', 'Clases grupales'],
    image: funcional,
    imageSm: funcionalSm,
    focus: '50% 45%',
  },
  {
    id: 'equipamiento',
    number: '04',
    title: 'Equipamiento profesional',
    description: 'Mancuernas de 2 a 60 kg, discos calibrados y máquinas biomecánicas para cada grupo muscular.',
    specs: ['2–60 kg', '50+ máquinas', 'Discos calibrados'],
    image: equipamiento,
    imageSm: equipamientoSm,
    focus: '60% 50%',
  },
];

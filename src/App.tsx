import { useCallback, useEffect, useState } from 'react';
import { DemoActionsProvider } from './context/DemoActions';
import { ScrollTrigger } from './animations/gsap';
import { Intro } from './sections/Intro/Intro';
import { Navbar } from './sections/Navbar/Navbar';
import { Hero } from './sections/Hero/Hero';
import { Philosophy } from './sections/Philosophy/Philosophy';
import { PowerBand } from './sections/PowerBand/PowerBand';
import { Disciplines } from './sections/Disciplines/Disciplines';
import { Facilities } from './sections/Facilities/Facilities';
import { Memberships } from './sections/Memberships/Memberships';
import { Finale } from './sections/Finale/Finale';
import { Footer } from './sections/Footer/Footer';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const reveal = useCallback(() => setHeroReady(true), []);

  // Las fuentes web cambian las medidas del texto: recalcular los ScrollTriggers.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <DemoActionsProvider>
      <a className="st-skip" href="#contenido">
        Saltar al contenido
      </a>
      <Intro onReveal={reveal} />
      <Navbar />
      <main id="contenido">
        <Hero ready={heroReady} />
        <Philosophy />
        <PowerBand />
        <Disciplines />
        <Facilities />
        <Memberships />
        <Finale />
      </main>
      <Footer />
      <div className="st-grain" aria-hidden="true" />
      <div className="st-scratches" aria-hidden="true" />
    </DemoActionsProvider>
  );
}

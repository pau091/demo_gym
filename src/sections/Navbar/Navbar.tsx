import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { NAV_LINKS } from '../../data/navigation';
import { CONTACT, SCHEDULE } from '../../data/contact';
import { Emblem } from '../../components/Logo/Logo';
import { Button } from '../../components/Button/Button';
import { gsap, prefersReducedMotion } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToSection } from '../../animations/scroll';
import styles from './Navbar.module.css';

const IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const rootRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGsap(
    () => {
      const menu = menuRef.current;
      if (!menu) return;
      const q = gsap.utils.selector(menu);
      const reduced = prefersReducedMotion();
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'expo.out' } })
        .set(menu, { autoAlpha: 1 })
        .fromTo(
          menu,
          { clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'polygon(100% 0, 100% 0, 100% 0, 100% 0)', opacity: reduced ? 0 : 1 },
          { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', opacity: 1, duration: reduced ? 0.2 : 0.8, ease: 'expo.inOut' },
        )
        .from(q('[data-menu-item]'), { yPercent: reduced ? 0 : 110, opacity: reduced ? 0 : 1, stagger: 0.05, duration: 0.8 }, reduced ? 0 : 0.35)
        .from(q('[data-menu-foot]'), { y: 20, autoAlpha: 0, duration: 0.6 }, reduced ? 0 : 0.6);
    },
    rootRef,
    [],
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.8).reverse();
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1080) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useScrollLock(open);
  useFocusTrap(menuRef, open, () => setOpen(false));

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToSection(id), 60);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <header ref={rootRef} className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${open ? styles.isOpen : ''}`}>
      <div className={`st-container ${styles.bar}`}>
        <a href="#inicio" className={styles.brand} onClick={go('inicio')} aria-label="ST GYM · STRONGEST — ir al inicio">
          <Emblem className={styles.isotipo} priority />
        </a>

        <nav className={styles.nav} aria-label="Principal">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={active === l.id ? styles.active : undefined}
                  aria-current={active === l.id ? 'true' : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="#membresias" onClick={go('membresias')} className={styles.cta}>
          Únete ahora
        </Button>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="menu-movil"
        ref={menuRef}
        className={styles.menu}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        inert={!open}
      >
        <div className={styles.menuInner}>
          <ol className={styles.menuList}>
            {NAV_LINKS.map((l, i) => (
              <li key={l.id}>
                <span className="st-lm">
                  <a href={`#${l.id}`} onClick={go(l.id)} data-menu-item className={styles.menuLink}>
                    <span className={styles.menuNum}>0{i + 1}</span>
                    {l.label}
                  </a>
                </span>
              </li>
            ))}
          </ol>
          <div className={styles.menuFoot} data-menu-foot>
            <Button href="#membresias" onClick={go('membresias')} size="lg">
              Únete ahora
            </Button>
            <div className={styles.menuInfo}>
              <p>{SCHEDULE[0].days} · {SCHEDULE[0].hours}</p>
              <p>{CONTACT.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

import { type MouseEvent } from 'react';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Wordmark } from '../../components/Logo/Logo';
import { NAV_LINKS } from '../../data/navigation';
import { CONTACT, SCHEDULE, SOCIALS } from '../../data/contact';
import { scrollToSection } from '../../animations/scroll';
import { useDemoActions } from '../../context/DemoActions';
import styles from './Footer.module.css';

export function Footer() {
  const { notify } = useDemoActions();

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  const demoLink = (label: string) => (e: MouseEvent) => {
    e.preventDefault();
    notify(`${label}: enlace de demostración. Aquí iría el perfil real del gimnasio.`);
  };

  return (
    <footer className={styles.footer}>
      <div className={`st-container ${styles.top}`}>
        <div className={styles.brand}>
          <Wordmark className={styles.logo} />
          <p className={styles.claim}>Forged by discipline. Un centro de alto rendimiento para quienes entrenan en serio.</p>
          <ul className={styles.socials} aria-label="Redes sociales">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={demoLink(s.label)} aria-label={s.label} className={styles.social}>
                  <span
                    className={styles.socialIcon}
                    style={{ WebkitMaskImage: `url("${s.icon}")`, maskImage: `url("${s.icon}")` }}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className={styles.col} aria-label="Navegación rápida">
          <h2 className={styles.heading}>Navegación</h2>
          <ul className={styles.links}>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.heading}>
            <Clock size={15} aria-hidden="true" /> Horarios
          </h2>
          <dl className={styles.schedule}>
            {SCHEDULE.map((s) => (
              <div key={s.days}>
                <dt>{s.days}</dt>
                <dd>{s.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <address className={styles.col}>
          <h2 className={styles.heading}>Contacto</h2>
          <ul className={styles.contact}>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>
                {CONTACT.address}
                <br />
                {CONTACT.city}
              </span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
          </ul>
        </address>
      </div>

      <div className={`st-container ${styles.bottom}`}>
        <p className={styles.disclaimer}>
          STRONGEST es un proyecto conceptual de demostración. Marca, precios, datos de contacto y horarios son ficticios.
        </p>
        <p className={styles.credit}>
          Designed &amp; Developed by <strong>Make It Real</strong>
        </p>
        <a href="#inicio" className={styles.toTop} onClick={go("inicio")} aria-label="Volver arriba">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}

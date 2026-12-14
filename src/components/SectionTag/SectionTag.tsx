import styles from './SectionTag.module.css';

interface SectionTagProps {
  index: string;
  label: string;
  className?: string;
}

/** Etiqueta de sección: «02 — NOSOTROS» con barra de acento. */
export function SectionTag({ index, label, className = '' }: SectionTagProps) {
  return (
    <p className={`${styles.tag} ${className}`} data-reveal>
      <span className={styles.index}>{index}</span>
      <span className={styles.bar} aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}

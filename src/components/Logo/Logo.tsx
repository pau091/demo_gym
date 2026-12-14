import wordmark from '../../assets/logos/strongest-wordmark.webp';
import wordmarkSm from '../../assets/logos/strongest-wordmark-sm.webp';
import isotipo from '../../assets/logos/strongest-isotipo.webp';
import isotipoSm from '../../assets/logos/strongest-isotipo-sm.webp';

interface LogoProps {
  className?: string;
  /** Carga prioritaria (hero) o diferida (footer). */
  priority?: boolean;
  alt?: string;
}

/** Logotipo completo STRONGEST (versión transparente del original). */
export function Wordmark({ className, priority, alt = 'STRONGEST' }: LogoProps) {
  return (
    <img
      className={className}
      src={wordmark}
      srcSet={`${wordmarkSm} 700w, ${wordmark} 954w`}
      sizes="(max-width: 760px) 92vw, 60vw"
      width={954}
      height={432}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
    />
  );
}

/** Isotipo S (versión transparente del original). */
export function Isotipo({ className, priority, alt = '' }: LogoProps) {
  return (
    <img
      className={className}
      src={isotipoSm}
      srcSet={`${isotipoSm} 220w, ${isotipo} 715w`}
      sizes="(max-width: 760px) 40vw, 220px"
      width={715}
      height={897}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}

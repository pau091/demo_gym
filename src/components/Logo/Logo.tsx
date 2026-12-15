import wordmark from '../../assets/logos/strongest-wordmark.webp';
import wordmarkSm from '../../assets/logos/strongest-wordmark-sm.webp';
import emblem from '../../assets/logos/st-gym-emblem.webp';
import emblemSm from '../../assets/logos/st-gym-emblem-sm.webp';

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

/** Emblema abreviado ST GYM (recorte transparente del logo original). */
export function Emblem({ className, priority, alt = '' }: LogoProps) {
  return (
    <img
      className={className}
      src={emblemSm}
      srcSet={`${emblemSm} 340w, ${emblem} 854w`}
      sizes="(max-width: 760px) 40vw, 200px"
      width={854}
      height={462}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}

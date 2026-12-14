import { useRef, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, MQ } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';
import styles from './Button.module.css';

type Variant = 'primary' | 'ghost' | 'steel';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** El botón se acerca ligeramente al cursor (solo escritorio). */
  magnetic?: boolean;
  icon?: ReactNode | false;
  size?: 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  magnetic = false,
  icon,
  size = 'md',
  className = '',
  type = 'button',
  disabled,
  ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(
    () => {
      if (!magnetic) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.fine} and ${MQ.motion}`, () => {
        const el = ref.current;
        if (!el) return;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });
    },
    ref,
    [magnetic],
  );

  const cls = `${styles.btn} ${styles[variant]} ${styles[size]} ${className}`;
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon !== false && <span className={styles.icon} aria-hidden="true">{icon ?? <ArrowUpRight size={18} strokeWidth={2.2} />}</span>}
    </>
  );

  if (href) {
    return (
      <a ref={(el) => { ref.current = el; }} className={cls} href={href} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }
  return (
    <button
      ref={(el) => { ref.current = el; }}
      className={cls}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../animations/gsap';
import styles from './Particles.module.css';

interface ParticlesProps {
  count?: number;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  a: number;
  tw: number;
}

/**
 * Partículas de energía muy sutiles (chispas que ascienden).
 * Ligero: canvas 2D, DPR limitado y pausa cuando no está visible.
 */
export function Particles({ count = 46, className = '' }: ParticlesProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const n = window.innerWidth < 760 ? Math.round(count * 0.5) : count;

    const spawn = (anywhere: boolean): Dot => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.6,
      vy: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.15,
      a: 0.15 + Math.random() * 0.55,
      tw: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const dots = Array.from({ length: n }, () => spawn(true));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy;
        d.x += d.vx;
        d.tw += 0.03;
        if (d.y < -10) Object.assign(d, spawn(false));
        const alpha = d.a * (0.6 + Math.sin(d.tw) * 0.4) * Math.min(1, d.y / (h * 0.35));
        ctx.beginPath();
        ctx.fillStyle = `rgba(101, 217, 255, ${alpha.toFixed(3)})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [count]);

  return <canvas ref={ref} className={`${styles.canvas} ${className}`} aria-hidden="true" />;
}

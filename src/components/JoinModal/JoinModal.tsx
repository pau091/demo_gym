import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, CheckCircle2, X } from 'lucide-react';
import { PLANS, formatCOP, getPlan, type PlanId } from '../../data/plans';
import { gsap, prefersReducedMotion } from '../../animations/gsap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { Button } from '../Button/Button';
import styles from './JoinModal.module.css';

interface JoinModalProps {
  plan: PlanId | null;
  onClose: () => void;
  onChangePlan: (plan: PlanId) => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  schedule: string;
  goal: string;
  consent: boolean;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: '', phone: '', email: '', schedule: '', goal: '', consent: false };

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = 'Escribe tu nombre completo.';
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Ingresa un teléfono válido.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Ingresa un correo válido.';
  if (!f.schedule) e.schedule = 'Elige un horario.';
  if (!f.consent) e.consent = 'Necesitamos tu autorización para contactarte.';
  return e;
}

/**
 * Modal de inscripción. Formulario simulado: no envía datos a ningún servicio.
 */
export function JoinModal({ plan, onClose, onChangePlan }: JoinModalProps) {
  const open = plan !== null;
  const [mounted, setMounted] = useState(open);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const uid = useId();

  // Montaje / reinicio al abrir
  useEffect(() => {
    if (open) {
      setMounted(true);
      setForm(EMPTY);
      setErrors({});
      setStatus('idle');
      closing.current = false;
    }
  }, [open]);

  // Animación de entrada
  useLayoutEffect(() => {
    if (!mounted || !open || !rootRef.current) return;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.from(rootRef.current, { autoAlpha: 0, duration: 0.2 });
        return;
      }
      gsap
        .timeline()
        .from(`.${styles.backdrop}`, { autoAlpha: 0, duration: 0.4, ease: 'power2.out' })
        .from(
          panelRef.current,
          { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', duration: 0.75, ease: 'expo.inOut' },
          0.05,
        )
        .from(`.${styles.reveal}`, { y: 18, autoAlpha: 0, stagger: 0.05, duration: 0.6 }, 0.45);
    }, rootRef);
    return () => ctx.revert();
  }, [mounted]);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const done = () => {
      setMounted(false);
      onClose();
    };
    if (prefersReducedMotion() || !panelRef.current) return done();
    gsap
      .timeline({ onComplete: done })
      .to(panelRef.current, { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', duration: 0.5, ease: 'expo.in' })
      .to(`.${styles.backdrop}`, { autoAlpha: 0, duration: 0.3 }, '-=0.2');
  }, [onClose]);

  useScrollLock(mounted);
  useFocusTrap(panelRef, mounted, requestClose);

  if (!mounted || !plan) return null;
  const current = getPlan(plan);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      panelRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    setStatus('sending');
    // Simulación: no hay backend ni servicios externos.
    window.setTimeout(() => setStatus('done'), 1100);
  };

  const field = (key: keyof FormState) => ({
    id: `${uid}-${key}`,
    name: key,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-err` : undefined,
  });

  const err = (key: keyof FormState) =>
    errors[key] ? (
      <span className={styles.error} id={`${uid}-${key}-err`}>
        {errors[key]}
      </span>
    ) : null;

  return createPortal(
    <div className={styles.root} ref={rootRef}>
      <div className={styles.backdrop} onClick={requestClose} aria-hidden="true" />
      <div
        className={styles.panel}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
      >
        <button className={styles.close} type="button" onClick={requestClose} aria-label="Cerrar">
          <X size={22} />
        </button>

        <aside className={`${styles.summary} ${current.featured ? styles.summaryFeatured : ''}`}>
          <p className={`${styles.kicker} ${styles.reveal}`}>Tu membresía</p>
          <div className={`${styles.tabs} ${styles.reveal}`} role="radiogroup" aria-label="Elige tu plan">
            {PLANS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={p.id === plan}
                className={styles.tab}
                onClick={() => onChangePlan(p.id)}
                disabled={status !== 'idle'}
              >
                {p.name}
              </button>
            ))}
          </div>
          <h2 className={`${styles.planName} ${styles.reveal}`} id={`${uid}-title`}>
            <span className="st-metal">{current.name}</span>
          </h2>
          <p className={`${styles.tagline} ${styles.reveal}`}>{current.tagline}</p>
          <p className={`${styles.price} ${styles.reveal}`}>
            {formatCOP(current.price)} <small>COP / mes</small>
          </p>
          <ul className={`${styles.features} ${styles.reveal}`}>
            {current.features.map((f) => (
              <li key={f}>
                <Check size={16} strokeWidth={2.6} aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>
          <p className={`${styles.note} ${styles.reveal}`}>Sin cláusulas de permanencia. Primera valoración incluida.</p>
        </aside>

        <div className={styles.body}>
          {status === 'done' ? (
            <div className={styles.success} role="status">
              <CheckCircle2 size={48} strokeWidth={1.6} className={styles.successIcon} aria-hidden="true" />
              <h3>Solicitud recibida, {form.name.trim().split(' ')[0]}.</h3>
              <p>
                Un entrenador te contactará para agendar tu primera sesión en el plan <strong>{current.name}</strong>.
              </p>
              <p className={styles.demoNote}>Esta es una demostración: ningún dato fue enviado ni almacenado.</p>
              <Button variant="ghost" onClick={requestClose} icon={false}>
                Volver a STRONGEST
              </Button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={submit} noValidate>
              <p className={`${styles.formTitle} ${styles.reveal}`}>
                Empieza hoy. <span className="st-accent">Nosotros te llamamos.</span>
              </p>
              <div className={`${styles.field} ${styles.reveal}`}>
                <label htmlFor={`${uid}-name`}>Nombre completo</label>
                <input {...field('name')} type="text" autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
                {err('name')}
              </div>
              <div className={`${styles.row} ${styles.reveal}`}>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-phone`}>Teléfono</label>
                  <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                  {err('phone')}
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-email`}>Correo</label>
                  <input {...field('email')} type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
                  {err('email')}
                </div>
              </div>
              <div className={`${styles.row} ${styles.reveal}`}>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-schedule`}>Horario preferido</label>
                  <select {...field('schedule')} value={form.schedule} onChange={(e) => update('schedule', e.target.value)}>
                    <option value="">Selecciona…</option>
                    <option>Mañana (05:00 — 11:00)</option>
                    <option>Mediodía (11:00 — 16:00)</option>
                    <option>Noche (16:00 — 23:00)</option>
                  </select>
                  {err('schedule')}
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-goal`}>Objetivo <em>(opcional)</em></label>
                  <select {...field('goal')} value={form.goal} onChange={(e) => update('goal', e.target.value)}>
                    <option value="">Selecciona…</option>
                    <option>Ganar fuerza</option>
                    <option>Ganar masa muscular</option>
                    <option>Perder grasa</option>
                    <option>Rendimiento deportivo</option>
                  </select>
                </div>
              </div>
              <div className={`${styles.check} ${styles.reveal}`}>
                <input {...field('consent')} type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} />
                <label htmlFor={`${uid}-consent`}>Acepto que STRONGEST me contacte sobre mi inscripción.</label>
                {err('consent')}
              </div>
              <div className={`${styles.actions} ${styles.reveal}`}>
                <Button type="submit" size="lg" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : `Quiero el plan ${current.name}`}
                </Button>
                <p className={styles.demoNote}>Formulario de demostración. No se procesan pagos.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

import { useEffect } from 'react';
import { Zap } from 'lucide-react';
import styles from './Toast.module.css';

interface ToastProps {
  toast: { id: number; message: string } | null;
  onDone: () => void;
}

/** Aviso breve en la esquina inferior; se anuncia a lectores de pantalla. */
export function Toast({ toast, onDone }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(onDone, 3200);
    return () => window.clearTimeout(t);
  }, [toast, onDone]);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {toast && (
        <p key={toast.id} className={styles.toast}>
          <Zap size={16} aria-hidden="true" />
          {toast.message}
        </p>
      )}
    </div>
  );
}

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { PlanId } from '../data/plans';
import { JoinModal } from '../components/JoinModal/JoinModal';
import { Toast } from '../components/Toast/Toast';

interface DemoActions {
  /** Abre el modal de inscripción con un plan preseleccionado. */
  openJoin: (plan?: PlanId) => void;
  /** Muestra un aviso breve (enlaces de demostración, confirmaciones). */
  notify: (message: string) => void;
}

const Ctx = createContext<DemoActions | null>(null);

export function DemoActionsProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const toastId = useRef(0);

  const openJoin = useCallback((p: PlanId = 'pro') => setPlan(p), []);
  const closeJoin = useCallback(() => setPlan(null), []);
  const notify = useCallback((message: string) => {
    toastId.current += 1;
    setToast({ id: toastId.current, message });
  }, []);

  const value = useMemo(() => ({ openJoin, notify }), [openJoin, notify]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <JoinModal plan={plan} onClose={closeJoin} onChangePlan={setPlan} />
      <Toast toast={toast} onDone={() => setToast(null)} />
    </Ctx.Provider>
  );
}

export function useDemoActions() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useDemoActions debe usarse dentro de DemoActionsProvider');
  return ctx;
}

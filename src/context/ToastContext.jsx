import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle, Close } from '../components/icons';
import { prefersReducedMotion } from '../lib/navigation';

const ToastContext = createContext(() => {});

const MAX_VISIBLE = 3;
const EXIT_MS = 150;

/**
 * showToast(message, { tone?: 'success' | 'error' | 'info', action?: { label, onClick }, duration? })
 * Plain showToast(message) still works and reads as a success confirmation.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Map());

  const remove = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(
      () => setToasts((list) => list.filter((t) => t.id !== id)),
      prefersReducedMotion() ? 0 : EXIT_MS,
    );
  }, []);

  const showToast = useCallback(
    (message, opts = {}) => {
      const id = nextId.current++;
      const toast = { id, message, tone: opts.tone || 'success', action: opts.action, leaving: false };
      setToasts((list) => [...list, toast].slice(-MAX_VISIBLE));
      const duration = opts.duration ?? (opts.action ? 6000 : 4000);
      timers.current.set(
        id,
        setTimeout(() => remove(id), duration),
      );
      return id;
    },
    [remove],
  );

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach(clearTimeout);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-0 sm:items-end sm:p-6"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }) {
  const Icon = toast.tone === 'error' ? AlertCircle : CheckCircle;
  const iconTone = toast.tone === 'error' ? 'text-[#FF8A75]' : toast.tone === 'info' ? 'text-white/70' : 'text-[#5BD49A]';
  return (
    <div
      role={toast.tone === 'error' ? 'alert' : 'status'}
      className={`pointer-events-auto flex w-full max-w-[400px] items-center gap-3 rounded-xl bg-ink py-2.5 pl-3.5 pr-2 text-[13.5px] text-white shadow-pop ${
        toast.leaving ? 'animate-toast-out' : 'animate-toast-in'
      }`}
    >
      <Icon className={`size-[18px] ${iconTone}`} />
      <p className="min-w-0 flex-1 leading-snug">{toast.message}</p>
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action.onClick();
            onDismiss();
          }}
          className="h-7 shrink-0 rounded-md px-2 text-[13px] font-semibold text-[#FF9C6B] transition-colors hover:bg-white/10"
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Close className="size-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}

export const useToast = () => useContext(ToastContext);

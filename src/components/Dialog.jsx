import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getFocusable, usePresence, useScrollLock } from '../lib/usePresence';
import { Close } from './icons';
import { Button, cx } from './ui';

/**
 * Accessible modal: focus moves in on open and back to the trigger on close,
 * Tab is trapped, Esc and backdrop click close it, page scroll is locked.
 * Renders as a bottom sheet on small screens.
 */
export default function Dialog({ open, onClose, title, description, eyebrow, children, className = '' }) {
  const { mounted, closing } = usePresence(open, 150);
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();
  const descId = useId();

  useScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const trigger = document.activeElement;
    const raf = requestAnimationFrame(() => {
      const panel = panelRef.current;
      const target = panel?.querySelector('[data-autofocus]') || getFocusable(panel)[0] || panel;
      target?.focus();
    });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = getFocusable(panelRef.current);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div
        aria-hidden="true"
        onClick={() => onCloseRef.current()}
        className={cx('absolute inset-0 bg-ink/30 backdrop-blur-[2px]', closing ? 'animate-fade-out' : 'animate-fade-in')}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx(
          'relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-2xl bg-surface p-6 shadow-pop outline-none sm:max-w-[440px] sm:rounded-2xl sm:p-7',
          'pb-[max(1.5rem,env(safe-area-inset-bottom))]',
          closing ? 'animate-dialog-out' : 'animate-dialog-in',
          className,
        )}
      >
        <div className="mb-5 pr-10">
          {eyebrow && <div className="mb-1.5 text-[12.5px] font-medium text-accent-ink">{eyebrow}</div>}
          <h2 id={titleId} className="display text-[20px] font-semibold leading-snug text-ink">
            {title}
          </h2>
          {description && (
            <p id={descId} className="mt-1 text-[13.5px] leading-relaxed text-ink-2">
              {description}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          aria-label="Close dialog"
          onClick={() => onCloseRef.current()}
          className="!absolute right-4 top-4"
        >
          <Close />
        </Button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

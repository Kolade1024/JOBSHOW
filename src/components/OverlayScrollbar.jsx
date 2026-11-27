import { useEffect, useRef, useState } from 'react';

const MIN_THUMB = 40;
const IDLE_MS = 1000;

/**
 * A floating page scrollbar with a transparent track, drawn over the content.
 * The native root scrollbar is hidden in index.css; scrolling itself (wheel,
 * keyboard, touch) stays fully native. Only shown on fine pointers (mouse/trackpad).
 */
export default function OverlayScrollbar() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  );
  const [thumb, setThumb] = useState({ top: 0, height: 0, scrollable: false });
  const [active, setActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const idle = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    document.documentElement.classList.add('overlay-scrollbar');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const el = document.documentElement;
      const view = el.clientHeight;
      const total = el.scrollHeight;
      const scrollable = total > view + 1;
      const height = scrollable ? Math.max(MIN_THUMB, (view / total) * view) : 0;
      const maxTop = view - height;
      const top = scrollable ? (window.scrollY / (total - view)) * maxTop : 0;
      setThumb({ top, height, scrollable });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      schedule();
      setActive(true);
      clearTimeout(idle.current);
      idle.current = setTimeout(() => setActive(false), IDLE_MS);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);

    return () => {
      document.documentElement.classList.remove('overlay-scrollbar');
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(idle.current);
    };
  }, [enabled]);

  if (!enabled || !thumb.scrollable) return null;

  const onPointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startScroll: window.scrollY };
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const el = document.documentElement;
    const view = el.clientHeight;
    const ratio = (el.scrollHeight - view) / (view - thumb.height);
    window.scrollTo({ top: drag.current.startScroll + (e.clientY - drag.current.startY) * ratio, behavior: 'auto' });
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const visible = active || dragging;

  return (
    <div aria-hidden="true" className="group pointer-events-none fixed inset-y-0 right-0 z-[65] w-3">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ transform: `translateY(${thumb.top}px)`, height: thumb.height }}
        className={`pointer-events-auto absolute right-0.5 top-0 w-1.5 cursor-default rounded-full bg-ink/25 transition-[opacity,width,background-color] duration-200 hover:w-2 hover:bg-ink/40 group-hover:opacity-100 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${dragging ? '!w-2 !bg-ink/45' : ''}`}
      />
    </div>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { cx } from './ui';

/**
 * Underlined tabs with a sliding indicator. Follows the WAI-ARIA tabs pattern:
 * one tab stop, arrow keys / Home / End move between tabs.
 * Panels should use id `${idBase}-panel-${id}` and aria-labelledby `${idBase}-tab-${id}`.
 */
export default function Tabs({ items, value, onChange, idBase, label, className = '', size = 'md' }) {
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const update = () => {
      const el = list.querySelector('[aria-selected="true"]');
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(list);
    return () => ro.disconnect();
  }, [value, items]);

  const onKeyDown = (e) => {
    const i = items.findIndex((t) => t.id === value);
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    onChange(items[next].id);
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <div className={cx('relative border-b border-line', className)}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t) => {
          const selected = t.id === value;
          return (
            <button
              key={t.id}
              id={`${idBase}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${idBase}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(t.id)}
              className={cx(
                'relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2.5 font-medium transition-colors duration-150 focus-visible:outline-offset-[-2px]',
                size === 'sm' ? 'h-10 text-[12.5px] uppercase tracking-[0.06em]' : 'h-11 text-[14px]',
                selected ? 'text-ink' : 'text-ink-2 hover:text-ink',
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className={cx(
                    'tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11.5px] font-medium transition-colors',
                    selected ? 'bg-ink text-white' : 'bg-subtle text-ink-2',
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {indicator && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-ink transition-[transform,width] duration-300 ease-out"
          style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
        />
      )}
    </div>
  );
}

/**
 * Custom dropdown that replaces the native <select>.
 *
 * Drop-in API: pass `value`, `onChange(e)` (read `e.target.value`) and <option>
 * children, exactly like a native select. Options may carry an `icon` prop.
 *
 * Follows the WAI-ARIA "select-only combobox" pattern: a button opens a listbox;
 * Arrow keys / Home / End move, Enter or Space picks, Esc closes, typing jumps
 * to a matching option. The list renders in a portal so it never gets clipped.
 */
import { Children, forwardRef, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePresence } from '../lib/usePresence';
import { Check, ChevronDown } from './icons';
import { cx } from './ui';

const TRIGGER =
  'flex w-full items-center gap-2 rounded-lg border border-line-input bg-surface pl-3 pr-9 text-left text-[16px] text-ink shadow-[0_1px_2px_rgb(17_17_16/0.04)] sm:text-[14px] ' +
  'transition-[border-color,box-shadow,background-color] duration-150 hover:border-[#B9B7B1] ' +
  'focus:outline-none focus-visible:border-accent focus-visible:ring-[3px] focus-visible:ring-accent/15 ' +
  'aria-expanded:border-accent aria-expanded:ring-[3px] aria-expanded:ring-accent/15 ' +
  'disabled:cursor-not-allowed disabled:bg-subtle disabled:text-ink-3';

const textOf = (node) => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement(node)) return textOf(node.props.children);
  return '';
};

function parseOptions(children) {
  return Children.toArray(children)
    .filter((c) => isValidElement(c) && c.type === 'option')
    .map((c) => ({
      value: String(c.props.value ?? textOf(c.props.children)),
      label: c.props.children,
      text: textOf(c.props.children),
      icon: c.props.icon,
      disabled: Boolean(c.props.disabled),
    }));
}

export const Select = forwardRef(function Select(
  {
    value,
    onChange,
    children,
    name,
    id,
    disabled,
    className = '',
    selectClassName = '',
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
  },
  forwardedRef,
) {
  const options = parseOptions(children);
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === String(value)));
  const selected = options[selectedIndex];

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const [pos, setPos] = useState(null);
  const { mounted, closing } = usePresence(open, 120);

  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const typeahead = useRef({ text: '', timer: 0 });
  const listId = useId();
  const optionId = (i) => `${listId}-opt-${i}`;

  const setTriggerRef = (el) => {
    triggerRef.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  /* Position the list under the trigger, flipping above when space is short. */
  useLayoutEffect(() => {
    if (!mounted) return undefined;
    const place = () => {
      const r = triggerRef.current?.getBoundingClientRect();
      if (!r) return;
      const listH = Math.min(listRef.current?.scrollHeight ?? 260, 280);
      const below = window.innerHeight - r.bottom;
      const up = below < listH + 12 && r.top > below;
      setPos({ left: r.left, width: r.width, top: up ? undefined : r.bottom + 6, bottom: up ? window.innerHeight - r.top + 6 : undefined, up });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [mounted]);

  /* Focus the list when it opens, close on outside press. */
  useEffect(() => {
    if (!open) return undefined;
    const raf = requestAnimationFrame(() => listRef.current?.focus({ preventScroll: true }));
    const onDown = (e) => {
      if (!listRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  /* Keep the highlighted option in view. */
  useEffect(() => {
    if (open) document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' });
  }, [open, active]); // eslint-disable-line react-hooks/exhaustive-deps

  const openList = () => {
    if (disabled) return;
    setActive(selectedIndex);
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus({ preventScroll: true });
  };
  const choose = (i) => {
    const opt = options[i];
    if (!opt || opt.disabled) return;
    if (opt.value !== String(value)) {
      const target = { value: opt.value, name };
      onChange?.({ target, currentTarget: target });
    }
    close();
  };
  const move = (from, step) => {
    let i = from;
    for (let n = 0; n < options.length; n += 1) {
      i = (i + step + options.length) % options.length;
      if (!options[i].disabled) return i;
    }
    return from;
  };
  const jumpTo = (key) => {
    const t = typeahead.current;
    clearTimeout(t.timer);
    t.text += key.toLowerCase();
    t.timer = setTimeout(() => {
      t.text = '';
    }, 500);
    const start = open ? active : selectedIndex;
    const order = [...options.keys()].map((k) => (start + 1 + k) % options.length);
    const hit = order.find((i) => !options[i].disabled && options[i].text.toLowerCase().startsWith(t.text));
    return hit;
  };

  const onTriggerKey = (e) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openList();
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const hit = jumpTo(e.key);
      if (hit !== undefined) choose(hit);
    }
  };

  const onListKey = (e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((a) => move(a, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((a) => move(a, -1));
        break;
      case 'Home':
        e.preventDefault();
        setActive(move(-1, 1));
        break;
      case 'End':
        e.preventDefault();
        setActive(move(options.length, -1));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        choose(active);
        break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        close();
        break;
      case 'Tab':
        close(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const hit = jumpTo(e.key);
          if (hit !== undefined) setActive(hit);
        }
    }
  };

  return (
    <div className={cx('relative', className)}>
      <button
        ref={setTriggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onTriggerKey}
        className={cx(TRIGGER, 'h-10 cursor-pointer', selectClassName)}
      >
        {selected?.icon && <span className="shrink-0">{selected.icon}</span>}
        <span className="min-w-0 flex-1 truncate">{selected?.label}</span>
      </button>
      <ChevronDown
        className={cx(
          'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-2 transition-transform duration-200',
          open && 'rotate-180',
        )}
      />

      {mounted &&
        pos &&
        createPortal(
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-activedescendant={optionId(active)}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabel ? undefined : id}
            onKeyDown={onListKey}
            style={{ left: pos.left, top: pos.top, bottom: pos.bottom, minWidth: pos.width }}
            className={cx(
              'fixed z-[60] max-h-[280px] max-w-[calc(100vw-16px)] overflow-y-auto overscroll-contain rounded-xl bg-surface p-1 shadow-pop outline-none',
              pos.up ? 'origin-bottom' : 'origin-top',
              closing ? 'animate-pop-out' : 'animate-pop-in',
            )}
          >
            {options.map((o, i) => {
              const isSelected = i === selectedIndex;
              const isActive = i === active;
              return (
                <li
                  key={o.value}
                  id={optionId(i)}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={o.disabled || undefined}
                  onPointerMove={() => !o.disabled && active !== i && setActive(i)}
                  onClick={() => choose(i)}
                  className={cx(
                    'flex min-h-9 cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[14px] text-ink transition-colors duration-100',
                    isActive && 'bg-subtle',
                    isSelected && 'font-medium',
                    o.disabled && 'cursor-not-allowed opacity-45',
                  )}
                >
                  {o.icon && <span className="shrink-0">{o.icon}</span>}
                  <span className="min-w-0 flex-1 whitespace-nowrap">{o.label}</span>
                  <Check
                    className={cx('size-4 text-accent-ink', isSelected ? 'opacity-100' : 'opacity-0')}
                    strokeWidth={2}
                  />
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </div>
  );
});

export default Select;

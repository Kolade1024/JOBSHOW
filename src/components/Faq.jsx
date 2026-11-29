import { useId, useState } from 'react';
import { Plus } from './icons';
import { cx } from './ui';

/** One accordion row. Height animates with the grid-rows trick; closed content is inert. */
export function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center justify-between gap-6 rounded-md py-5 text-left text-[15px] font-medium text-ink"
        >
          <span>{question}</span>
          <span
            className={cx(
              'inline-flex size-7 shrink-0 items-center justify-center rounded-full text-ink-2 transition-[transform,background-color,color] duration-200 ease-out group-hover:bg-ink/[0.05] group-hover:text-ink',
              open && 'rotate-45',
            )}
          >
            <Plus />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={cx(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
        inert={open ? undefined : true}
      >
        <div className="overflow-hidden">
          <div className="max-w-2xl pb-5 pr-10 text-[14.5px] leading-relaxed text-ink-2">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** A list of [question, answer] pairs. */
export function FaqList({ items, className = '' }) {
  return (
    <div className={cx('divide-y divide-line border-y border-line', className)}>
      {items.map(([q, a]) => (
        <FaqItem key={q} question={q}>
          {a}
        </FaqItem>
      ))}
    </div>
  );
}

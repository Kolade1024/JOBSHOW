/**
 * Shared design-system primitives. Every page builds from these instead of
 * hand-rolling its own button, card or badge.
 */
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const cx = (...parts) => parts.filter(Boolean).join(' ');
export { cx };

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */
const BUTTON_BASE =
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium select-none border border-transparent ' +
  'transition-[background-color,box-shadow,color,transform] duration-150 ease-out active:scale-[0.97] ' +
  'disabled:pointer-events-none disabled:opacity-45 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas';

const BUTTON_VARIANTS = {
  primary: 'bg-ink text-white shadow-[0_1px_2px_rgb(17_17_16/0.12)] hover:bg-[#2A2A28]',
  secondary: 'bg-surface text-ink shadow-control hover:shadow-control-hover hover:bg-[#FCFCFB]',
  ghost: 'text-ink-2 hover:text-ink hover:bg-ink/[0.05]',
  soft: 'bg-accent-soft text-accent-ink hover:bg-[#FBE3D6]',
  link: 'text-ink-2 hover:text-ink underline-offset-4 hover:underline !px-0 !h-auto active:scale-100',
};

const BUTTON_SIZES = {
  sm: 'h-8 px-3 text-[13px] rounded-lg',
  md: 'h-9 px-3.5 text-[13.5px] rounded-lg',
  lg: 'h-11 px-5 text-[14.5px] rounded-[10px]',
};

const ICON_ONLY = { sm: '!px-0 w-8', md: '!px-0 w-9', lg: '!px-0 w-11' };

export const buttonClass = ({ variant = 'secondary', size = 'md', iconOnly = false, className = '' } = {}) =>
  cx(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], iconOnly && ICON_ONLY[size], className);

/**
 * `to` renders a router <Link>; otherwise a <button>.
 * Icon buttons need an aria-label.
 */
export const Button = forwardRef(function Button(
  { variant, size, iconOnly, className, to, state, href, type = 'button', children, ...rest },
  ref,
) {
  const cls = buttonClass({ variant, size, iconOnly, className });
  if (href !== undefined) {
    return (
      <a ref={ref} href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  if (to !== undefined) {
    return (
      <Link ref={ref} to={to} state={state} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {children}
    </button>
  );
});

/* ------------------------------------------------------------------ */
/* Surfaces                                                            */
/* ------------------------------------------------------------------ */
export function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={cx('rounded-xl border border-transparent bg-surface shadow-card', className)} {...rest}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, description, actions, className = '' }) {
  return (
    <div className={cx('flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6', className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
        {description && <p className="mt-0.5 text-[13px] text-ink-2">{description}</p>}
      </div>
      {actions}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badge                                                               */
/* ------------------------------------------------------------------ */
const BADGE_TONES = {
  neutral: 'bg-subtle text-ink-2',
  accent: 'bg-accent-soft text-accent-ink',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  ink: 'bg-ink text-white',
};
export function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={cx(
        'inline-flex h-[22px] items-center whitespace-nowrap rounded-full px-2 text-[12px] font-medium leading-none',
        BADGE_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small marketing eyebrow. Kept for section labels that name the content. */
export function Eyebrow({ children, className = '' }) {
  return (
    <span className={cx('inline-flex items-center text-[13px] font-medium text-accent-ink', className)}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Avatar                                                              */
/* ------------------------------------------------------------------ */
const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

const AVATAR_SIZES = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-[11.5px]',
  md: 'size-10 text-[13px]',
  lg: 'size-12 text-[14px]',
};

export function Avatar({ name, src, size = 'sm', pending = false, className = '' }) {
  const box = cx('relative inline-flex shrink-0 items-center justify-center rounded-full', AVATAR_SIZES[size], className);
  if (pending) {
    return (
      <span className={cx(box, 'border border-dashed border-ink-3 text-ink-3')} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M12 7v5l3 2" />
        </svg>
      </span>
    );
  }
  if (src) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={cx(box, 'img-outline bg-subtle object-cover')}
      />
    );
  }
  return (
    <span className={cx(box, 'bg-subtle font-semibold text-ink-2')} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Quota meter: the product's signature. One pip per guaranteed       */
/* interview, filled as interviews are confirmed.                      */
/* ------------------------------------------------------------------ */
export function QuotaMeter({ done, quota, size = 'sm', showLabel = true, className = '' }) {
  const filled = Math.min(done, quota);
  const extra = Math.max(0, done - quota);
  const met = done >= quota;
  return (
    <div className={cx('min-w-0', className)}>
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={quota}
        aria-valuenow={filled}
        aria-label={`${done} of ${quota} guaranteed interviews`}
        className={cx('flex items-center', size === 'lg' ? 'gap-1' : 'gap-[3px]')}
      >
        {Array.from({ length: quota }, (_, i) => (
          <span
            key={i}
            style={{ transitionDelay: `${i * 35}ms` }}
            className={cx(
              'flex-1 rounded-full transition-colors duration-300 ease-out',
              size === 'lg' ? 'h-2' : 'h-1.5',
              i < filled ? (met ? 'bg-success' : 'bg-accent') : 'bg-ink/[0.09]',
            )}
          />
        ))}
      </div>
      {showLabel && (
        <p className="tabular mt-1.5 text-[12px] text-ink-2">
          <span className="font-medium text-ink">{done}</span> of {quota} interviews
          {extra > 0 && <span className="text-success"> · +{extra} over quota</span>}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */
export function Stat({ label, value, hint, tone, onClick, active = false, children }) {
  const valueTone = tone === 'accent' ? 'text-accent-ink' : tone === 'success' ? 'text-success' : 'text-ink';
  const body = (
    <>
      <span className="text-[12.5px] font-medium text-ink-2">{label}</span>
      <span className={cx('display tabular mt-1 block text-[26px] font-semibold leading-none', valueTone)}>{value}</span>
      {hint && <span className="mt-2 block text-[12px] text-ink-2">{hint}</span>}
      {children}
    </>
  );
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cx(
          'group block w-full rounded-lg p-4 text-left transition-colors duration-150 hover:bg-subtle/70 sm:p-5',
          active && 'bg-accent-soft/60 hover:bg-accent-soft',
        )}
      >
        {body}
      </button>
    );
  }
  return <div className="p-4 sm:p-5">{body}</div>;
}

/** A row of stats inside one card, separated by hairlines. */
export function StatGroup({ children, className = '' }) {
  return (
    <Card className={cx('grid grid-cols-2 divide-line p-1 lg:grid-cols-4 lg:divide-x [&>*]:min-w-0', className)}>
      {children}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Empty state                                                         */
/* ------------------------------------------------------------------ */
export function EmptyState({ icon: IconC, title, children, action, className = '' }) {
  return (
    <div className={cx('flex flex-col items-center px-6 py-12 text-center', className)}>
      {IconC && (
        <span className="mb-4 inline-flex size-10 items-center justify-center rounded-full bg-subtle text-ink-2">
          <IconC className="size-5" />
        </span>
      )}
      <h3 className="text-[14.5px] font-semibold text-ink">{title}</h3>
      {children && <p className="mt-1 max-w-sm text-[13.5px] leading-relaxed text-ink-2">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page headers                                                        */
/* ------------------------------------------------------------------ */
/** Workspace page header: left-aligned, dense. */
export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
      <div className="min-w-0">
        {eyebrow && <div className="mb-2 text-[13px] text-ink-2">{eyebrow}</div>}
        <h1 className="display text-[26px] font-semibold leading-tight text-ink sm:text-[30px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-ink-2">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/** Marketing page intro: centered, editorial. */
export function PageIntro({ tag, title, children }) {
  return (
    <section className="px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        {tag && <Eyebrow className="mb-4">{tag}</Eyebrow>}
        <h1 className="display text-[36px] font-semibold leading-[1.05] text-ink sm:text-[52px]">{title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink-2">{children}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Segmented control                                                   */
/* ------------------------------------------------------------------ */
export function Segmented({ label, options, value, onChange, className = '' }) {
  return (
    <div role="radiogroup" aria-label={label} className={cx('inline-flex rounded-lg bg-subtle p-0.5', className)}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.value)}
            className={cx(
              'inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-150',
              selected ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:text-ink',
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cx('tabular text-[12px]', selected ? 'text-ink-2' : 'text-ink-3')}>{o.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

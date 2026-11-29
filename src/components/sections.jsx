/** Section-level building blocks shared by the content pages. */
import { Link } from 'react-router-dom';
import { ROUTES } from '../lib/navigation';
import { formatPrice, PACKAGES } from '../data/packages';
import { ArrowRight, Quote } from './icons';
import { Avatar, Button, Card, Eyebrow, cx } from './ui';

/** Standard page section with consistent padding and an optional top rule. */
export function Section({ id, children, className = '', rule = true, tone }) {
  return (
    <section
      id={id}
      className={cx(
        'scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24',
        rule && 'border-t border-line',
        tone === 'surface' && 'bg-surface',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeader({ eyebrow, title, children, align = 'center', className = '' }) {
  const centered = align === 'center';
  return (
    <div className={cx('mb-10 sm:mb-12', centered ? 'mx-auto max-w-xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="display text-[30px] font-semibold leading-[1.1] text-ink sm:text-[40px]">{title}</h2>
      {children && <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{children}</p>}
    </div>
  );
}

/** Small square that frames an icon at the top of a card. */
export function IconTile({ icon: IconC, tone = 'neutral' }) {
  return (
    <span
      className={cx(
        'inline-flex size-10 items-center justify-center rounded-xl',
        tone === 'accent' ? 'bg-accent-soft text-accent-ink' : 'bg-subtle text-ink',
      )}
    >
      <IconC className="size-5" />
    </span>
  );
}

export function TestimonialCard({ quote, name, role }) {
  return (
    <Card as="figure" className="flex h-full flex-col p-6 sm:p-7">
      <Quote className="size-5 text-accent-ink" />
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">{quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Avatar name={name} size="md" />
        <div>
          <p className="text-[14px] font-semibold text-ink">{name}</p>
          <p className="text-[13px] text-ink-2">{role}</p>
        </div>
      </figcaption>
    </Card>
  );
}

/** Closing band that routes every page back to the flagship offer. */
export function AcceleratorCTA({
  title = 'Rather have us run your job search?',
  children,
}) {
  const pkg = PACKAGES[0];
  return (
    <Section rule={false} className="!pt-0">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 rounded-2xl bg-ink px-6 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[#FF9C6B]">Job Application Accelerator</p>
          <h2 className="display mt-2 text-[24px] font-semibold leading-tight sm:text-[30px]">{title}</h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
            {children ||
              `A dedicated specialist applies for you every weekday until you land ${pkg.quota} interviews. ${formatPrice(pkg.price)}, one time.`}
          </p>
        </div>
        <Link
          to={ROUTES.accelerator}
          state={{ anchor: 'accelerator-funnel' }}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[10px] bg-white px-5 text-[14.5px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-white/90 active:scale-[0.97]"
        >
          Start my job search <ArrowRight />
        </Link>
      </div>
    </Section>
  );
}

/** Two-column feature list used for "what you get" style content. */
export function FeatureGrid({ items, columns = 2 }) {
  return (
    <dl className={cx('grid grid-cols-1 gap-x-10 gap-y-8', columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2')}>
      {items.map(([title, body]) => (
        <div key={title}>
          <dt className="text-[15px] font-semibold text-ink">{title}</dt>
          <dd className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{body}</dd>
        </div>
      ))}
    </dl>
  );
}


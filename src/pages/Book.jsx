import { Link } from 'react-router-dom';
import { SESSIONS } from '../data/booking';
import { formatPrice } from '../data/packages';
import { ArrowRight, Clock, Video } from '../components/icons';
import { Badge, PageIntro, cx } from '../components/ui';
import { Section } from '../components/sections';

export default function Book() {
  return (
    <>
      <PageIntro tag="Book a session" title="Choose your session">
        Pick a session type, see availability in your own time zone and book in minutes.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {SESSIONS.map((s) => (
            <li key={s.slug} className={cx(s.featured && 'sm:col-span-2')}>
              <Link
                to={`/book/${s.slug}`}
                className={cx(
                  'group flex h-full flex-col rounded-xl border border-transparent bg-surface p-6 shadow-card transition-shadow duration-200 hover:shadow-raised sm:p-7',
                  s.featured && '!shadow-[0_0_0_2px_#111110,0_8px_24px_-8px_rgb(17_17_16/0.18)]',
                )}
              >
                {s.featured && (
                  <Badge tone="accent" className="mb-3 self-start">
                    Most booked
                  </Badge>
                )}
                <h2 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">{s.title}</h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{s.description}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {s.minutes} min
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="size-3.5" /> {s.channel}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="tabular text-[15px] font-semibold text-ink">{s.price ? formatPrice(s.price) : 'Free'}</span>
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-subtle text-ink transition-[background-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-white">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getSession, localTimeZone, slotsFor, TIMEZONES } from '../data/booking';
import { formatPrice } from '../data/packages';
import { useToast } from '../context/ToastContext';
import { Select, TextAreaField, TextField } from '../components/Field';
import { ArrowLeft, Calendar, Check, CheckCircle, Clock, Globe, Video } from '../components/icons';
import { Button, Card, cx } from '../components/ui';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();

function useFormatters(tz) {
  return useMemo(
    () => ({
      time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }),
      long: new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: tz }),
      month: new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }),
      day: new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
    }),
    [tz],
  );
}

/* ------------------------------------------------------------------ */
/* Month calendar                                                      */
/* ------------------------------------------------------------------ */
function MonthCalendar({ month, setMonth, selected, onSelect, isOpen, fmt }) {
  const today = startOfDay(new Date());
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = month < new Date(today.getFullYear(), today.getMonth() + 1, 1);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[14.5px] font-semibold text-ink" aria-live="polite">
          {fmt.month.format(month)}
        </p>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" iconOnly aria-label="Previous month" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>
            <ArrowLeft className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" iconOnly aria-label="Next month" disabled={!canNext} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>
            <ArrowLeft className="size-4 rotate-180" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center" role="grid" aria-label="Choose a day">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pb-1 text-[12px] font-medium text-ink-2" aria-hidden="true">
            {w}
          </span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const open = isOpen(d);
          const isSel = sameDay(d, selected);
          const isToday = sameDay(d, today);
          return (
            <button
              key={d.toISOString()}
              type="button"
              disabled={!open}
              aria-pressed={isSel}
              aria-label={`${fmt.day.format(d)}${open ? '' : ', unavailable'}`}
              onClick={() => onSelect(d)}
              className={cx(
                'tabular relative mx-auto flex aspect-square w-full max-w-11 items-center justify-center rounded-lg text-[14px] transition-[background-color,color] duration-150',
                isSel && 'bg-ink font-semibold text-white',
                !isSel && open && 'bg-accent-soft/70 font-medium text-accent-ink hover:bg-accent-soft',
                !open && 'cursor-not-allowed text-ink-3',
              )}
            >
              {d.getDate()}
              {isToday && <span aria-hidden="true" className={cx('absolute bottom-1 h-0.5 w-3 rounded-full', isSel ? 'bg-white' : 'bg-accent')} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function BookSession() {
  const { slug } = useParams();
  const session = getSession(slug);
  const showToast = useToast();
  const [tz, setTz] = useState(localTimeZone);
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [step, setStep] = useState(1);
  const [booked, setBooked] = useState(null);
  const [details, setDetails] = useState({ name: '', email: '', phone: '', notes: '' });
  const fmt = useFormatters(tz);

  if (!session) return <Navigate to="/book" replace />;

  const zones = TIMEZONES.includes(tz) ? TIMEZONES : [tz, ...TIMEZONES];
  const slots = day ? slotsFor(day, slug) : [];
  const price = session.price ? formatPrice(session.price) : 'Free';
  const set = (k) => (e) => setDetails((d) => ({ ...d, [k]: e.target.value }));

  const confirm = (e) => {
    e.preventDefault();
    setBooked({ slot, name: details.name.trim(), email: details.email.trim() });
    showToast('Your session is booked. A confirmation email is on its way.');
  };

  const header = (
    <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
      <div className="min-w-0">
        <h1 className="display text-[22px] font-semibold leading-tight text-ink sm:text-[26px]">{session.title}</h1>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-ink-2">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" /> {session.minutes} minutes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Video className="size-4" /> {session.channel}
          </span>
          <span className="font-medium text-ink">{price}</span>
        </p>
      </div>
      {!booked && (
        <ol className="flex shrink-0 items-center gap-2 text-[12.5px] font-medium" aria-label="Booking progress">
          <li aria-current={step === 1 ? 'step' : undefined} className={step === 1 ? 'text-accent-ink' : 'text-ink-2'}>
            1 · Time
          </li>
          <li aria-hidden="true" className="h-px w-4 bg-line-strong" />
          <li aria-current={step === 2 ? 'step' : undefined} className={step === 2 ? 'text-accent-ink' : 'text-ink-2'}>
            2 · Details
          </li>
        </ol>
      )}
    </div>
  );

  return (
    <section className="px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/book" className="mb-5 inline-flex items-center gap-1.5 rounded-md text-[13.5px] font-medium text-ink-2 transition-colors hover:text-ink">
          <ArrowLeft className="size-4" /> All sessions
        </Link>

        <Card className="overflow-hidden">
          {header}

          {booked ? (
            <div className="flex animate-step-in flex-col items-center px-6 py-14 text-center">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
                <CheckCircle className="size-6" />
              </span>
              <h2 className="display mt-5 text-[24px] font-semibold text-ink">You’re booked</h2>
              <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-ink-2">
                {fmt.long.format(booked.slot)} at {fmt.time.format(booked.slot)} ({tz.replace(/_/g, ' ')}). We sent the Google Meet
                link to {booked.email}.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                <Button to="/book">Book another session</Button>
                <Button variant="primary" to="/">
                  Back to home
                </Button>
              </div>
            </div>
          ) : step === 1 ? (
            <div className="grid animate-step-in md:grid-cols-[1.35fr_1fr]">
              <div className="p-5 sm:p-7">
                <MonthCalendar
                  month={month}
                  setMonth={setMonth}
                  selected={day}
                  onSelect={(d) => {
                    setDay(d);
                    setSlot(null);
                  }}
                  isOpen={(d) => slotsFor(d, slug).length > 0}
                  fmt={fmt}
                />
                <div className="mt-5 flex items-center gap-2">
                  <Globe className="size-4 shrink-0 text-ink-2" />
                  <label htmlFor="tz" className="sr-only">
                    Time zone
                  </label>
                  <Select id="tz" value={tz} onChange={(e) => setTz(e.target.value)} className="w-full max-w-[260px]" selectClassName="!h-9 text-[13.5px]">
                    {zones.map((z) => (
                      <option key={z} value={z}>
                        {z.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="border-t border-line p-5 sm:p-7 md:border-l md:border-t-0">
                {day ? (
                  <>
                    <p className="text-[13px] font-semibold text-ink">{fmt.day.format(day)}</p>
                    <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-1" role="radiogroup" aria-label="Available times">
                      {slots.map((s) => {
                        const on = slot && s.getTime() === slot.getTime();
                        return (
                          <button
                            key={s.toISOString()}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => setSlot(s)}
                            className={cx(
                              'tabular flex h-10 items-center justify-center gap-2 rounded-lg border text-[14px] font-medium transition-[background-color,border-color,color] duration-150',
                              on ? 'border-ink bg-ink text-white' : 'border-line-input bg-surface text-ink hover:border-ink/40',
                            )}
                          >
                            {on && <Check className="size-4" strokeWidth={2} />}
                            {fmt.time.format(s)}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="flex h-full min-h-40 flex-col items-center justify-center text-center">
                    <Calendar className="size-6 text-ink-3" />
                    <p className="mt-3 text-[14px] text-ink-2">Pick a highlighted day to see open times.</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-7 md:col-span-2">
                <p className="min-w-0 truncate text-[13.5px] text-ink-2" aria-live="polite">
                  {slot ? `${fmt.long.format(slot)} at ${fmt.time.format(slot)}` : 'No time selected yet'}
                </p>
                <Button variant="primary" disabled={!slot} onClick={() => setStep(2)}>
                  Continue
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={confirm} className="grid animate-step-in md:grid-cols-[1.35fr_1fr]">
              <div className="space-y-4 p-5 sm:p-7">
                <TextField label="Full name" required autoComplete="name" value={details.name} onChange={set('name')} data-autofocus />
                <TextField label="Email" type="email" required autoComplete="email" value={details.email} onChange={set('email')} />
                <TextField label="Phone" optional type="tel" autoComplete="tel" value={details.phone} onChange={set('phone')} />
                <TextAreaField label="Anything we should know?" optional rows={3} value={details.notes} onChange={set('notes')} />
              </div>
              <div className="flex flex-col border-t border-line bg-subtle/60 p-5 sm:p-7 md:border-l md:border-t-0">
                <p className="text-[13px] font-semibold text-ink">Your booking</p>
                <p className="mt-2 text-[14.5px] font-medium text-ink">{session.title}</p>
                <p className="mt-1 text-[13.5px] text-ink-2">
                  {fmt.long.format(slot)} at {fmt.time.format(slot)}
                </p>
                <p className="text-[13px] text-ink-2">{tz.replace(/_/g, ' ')}</p>
                <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
                  <span className="text-[13.5px] font-medium text-ink">Total</span>
                  <span className="display tabular text-[22px] font-semibold text-ink">{price}</span>
                </div>
                <div className="mt-auto space-y-2 pt-6">
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    {session.price ? `Confirm and pay ${price}` : 'Confirm booking'}
                  </Button>
                  <Button variant="ghost" className="w-full" onClick={() => setStep(1)}>
                    <ArrowLeft className="size-4" /> Change time
                  </Button>
                </div>
              </div>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}

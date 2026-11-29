import { Link, Navigate, useParams } from 'react-router-dom';
import { ARTICLES, getArticle } from '../data/articles';
import { useToast } from '../context/ToastContext';
import { AcceleratorCTA, Section } from '../components/sections';
import { ArrowLeft, ArrowRight, Clock } from '../components/icons';
import { Button, PageIntro } from '../components/ui';

export function Articles() {
  return (
    <>
      <PageIntro tag="Blog" title="Career guidance for every stage">
        Practical insights to help you navigate job searches, career changes and unexpected transitions.
      </PageIntro>
      <Section rule={false} className="!pt-0">
        <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          {ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link
                to={`/articles/${a.slug}`}
                className="group flex h-full flex-col rounded-xl border border-transparent bg-surface p-6 shadow-card transition-shadow duration-200 hover:shadow-raised sm:p-7"
              >
                <p className="tabular flex items-center gap-2 text-[12.5px] text-ink-2">
                  {a.date} <span aria-hidden="true">·</span> {a.readTime}
                </p>
                <h2 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ink">{a.title}</h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{a.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink">
                  Read article <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const a = getArticle(slug);
  const showToast = useToast();
  if (!a) return <Navigate to="/articles" replace />;

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: a.title, url });
      else {
        await navigator.clipboard.writeText(url);
        showToast('Link copied to your clipboard.');
      }
    } catch {
      /* the person closed the share sheet */
    }
  };

  const others = ARTICLES.filter((x) => x.slug !== a.slug);

  return (
    <>
      <article className="px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <div className="mx-auto max-w-2xl">
          <Link to="/articles" className="mb-8 inline-flex items-center gap-1.5 rounded-md text-[13.5px] font-medium text-ink-2 transition-colors hover:text-ink">
            <ArrowLeft className="size-4" /> All articles
          </Link>
          <p className="tabular flex items-center gap-2 text-[13px] text-ink-2">
            {a.date} <span aria-hidden="true">·</span>
            <Clock className="size-3.5" /> {a.readTime}
          </p>
          <h1 className="display mt-3 text-[34px] font-semibold leading-[1.08] text-ink sm:text-[44px]">{a.title}</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{a.excerpt}</p>

          <div className="mt-10 space-y-6 border-t border-line pt-10 text-[16.5px] leading-[1.75] text-ink">
            {a.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <blockquote className="display my-12 border-l-2 border-accent pl-6 text-[21px] font-medium leading-snug text-ink sm:text-[24px]">
            “{a.quote}”
          </blockquote>

          <div className="flex items-center justify-between border-t border-line pt-6">
            <p className="text-[13.5px] text-ink-2">By the JobShow team</p>
            <Button size="sm" onClick={share}>
              Share this article
            </Button>
          </div>

          <div className="mt-14">
            <h2 className="text-[15px] font-semibold text-ink">Keep reading</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/articles/${o.slug}`} className="group flex items-center justify-between gap-4 py-4">
                    <span className="text-[15px] font-medium text-ink group-hover:text-accent-ink">{o.title}</span>
                    <ArrowRight className="size-4 shrink-0 text-ink-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
      <AcceleratorCTA />
    </>
  );
}

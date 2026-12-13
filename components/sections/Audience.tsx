import { type AudienceCard, type SiteContent } from '@/content/types';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ArrowDown, Check, GraduationCap, School, Team } from '@/components/ui/Icons';
import { LineTitle } from '@/components/ui/LineTitle';
import { MailLink } from '@/components/ui/MailLink';

/** Brand colour code, as on arlioz.be's Expertises cards. */
export const tone = {
  orange: { hx: 'hx-orange', ico: 'bg-orange/13 text-orange-light', accent: 'text-orange-light' },
  blue: { hx: 'hx-blue', ico: 'bg-blue/14 text-blue-light', accent: 'text-blue-light' },
  green: { hx: 'hx-green', ico: 'bg-green/14 text-green-light', accent: 'text-green-light' },
} as const;

const icons = { cap: GraduationCap, school: School, team: Team } as const;

/**
 * One audience, read top to bottom: who, where they are today (grey), where they will
 * be (ink, after the arrow), what we do, then the contact link. The today / after
 * labels are only for screen readers; the arrow says it.
 */
function Card({ item, labels }: { item: AudienceCard; labels: SiteContent['audience']['labels'] }) {
  const t = tone[item.accent];
  const Icon = icons[item.icon];
  return (
    <article
      className={`offer card-hover ${t.hx} relative flex flex-col rounded-card border border-line-2 bg-surface`}
    >
      <div className="hx" aria-hidden="true" />
      <div className="hx-line" aria-hidden="true" />

      <div className="relative flex items-center gap-4">
        <span
          aria-hidden="true"
          className={`inline-flex h-12 w-12 flex-none items-center justify-center rounded-tile ${t.ico}`}
        >
          <Icon />
        </span>
        <h3 className="m-0 font-display text-card leading-[1.1] font-medium tracking-[-0.025em]">
          {item.title}
        </h3>
      </div>

      <dl className="relative m-0 flex flex-col gap-3">
        <div>
          <dt className="sr-only">{labels.problem}</dt>
          <dd className="m-0 text-base leading-[1.6] text-muted">{item.problem}</dd>
        </div>
        <div>
          <dt className="sr-only">{labels.result}</dt>
          <dd className="m-0 flex flex-col gap-3 text-[17px] leading-[1.55] font-medium text-paper">
            <ArrowDown size={18} className={t.accent} />
            {item.result}
          </dd>
        </div>
      </dl>

      <ul className="relative m-0 flex list-none flex-col gap-2.5 border-t border-line-2 p-0 pt-5">
        {item.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-base leading-[1.5] text-paper-2">
            <Check className={`mt-1 flex-none ${t.accent}`} />
            {point}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-2">
        <MailLink link={item.cta} />
      </div>
    </article>
  );
}

export function Audience({ content }: { content: SiteContent }) {
  const { audience: a } = content;
  return (
    <section
      id="public"
      aria-labelledby="audience-title"
      className="border-y border-line bg-ink-2 py-section"
    >
      <div className="container-site">
        <div className="mb-[clamp(48px,6vw,80px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <div className="flex min-w-0 max-w-[780px] flex-col gap-[26px]">
            <Eyebrow index={a.index} label={a.label} animated />
            <LineTitle
              id="audience-title"
              lines={a.title}
              className="font-display text-h2 leading-none font-medium tracking-[-0.035em]"
            />
          </div>
          <p className="sx-txt m-0 max-w-[440px] text-[17px] leading-[1.6] text-muted text-pretty">
            {a.intro}
          </p>
        </div>

        <div className="offers offers-3">
          {a.items.map((item) => (
            <Card key={item.title} item={item} labels={a.labels} />
          ))}
        </div>
      </div>
    </section>
  );
}

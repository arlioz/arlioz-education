import { type Format, type SiteContent } from '@/content/types';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Check } from '@/components/ui/Icons';
import { LineTitle } from '@/components/ui/LineTitle';
import { mailto } from '@/components/ui/MailLink';

/** One format, in arlioz.be's Start card: the highlighted one is orange with the primary button. */
function FormatCard({ format }: { format: Format }) {
  const primary = format.primary === true;
  return (
    <article
      className={`card-hover ${primary ? 'hx-orange' : 'hx-green'} relative flex flex-col gap-6 rounded-card border border-line-2 bg-surface p-[clamp(28px,3vw,44px)]`}
    >
      <div className="hx" aria-hidden="true" />
      <div className="hx-line" aria-hidden="true" />
      <div className="relative flex flex-col gap-3">
        <h3 className="m-0 font-display text-[clamp(26px,2.4vw,34px)] leading-[1.05] font-medium tracking-[-0.03em]">
          {format.title}
        </h3>
        {format.meta && <p className="label-mono-sm m-0 text-muted-3">{format.meta}</p>}
      </div>
      <p className="relative m-0 text-[17px] leading-[1.6] text-paper-2">{format.text}</p>
      <ul className="relative m-0 flex list-none flex-col gap-2.5 border-t border-line-2 p-0 pt-5">
        {format.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-base leading-[1.5] text-paper-2">
            <Check
              className={`mt-1 flex-none ${primary ? 'text-orange-light' : 'text-green-light'}`}
            />
            {point}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto pt-2">
        <ButtonLink href={mailto(format.cta.subject)} variant={primary ? 'primary' : 'glass'} arrow>
          {format.cta.label}
        </ButtonLink>
      </div>
    </article>
  );
}

export function Formats({ content }: { content: SiteContent }) {
  const { formats: f } = content;
  return (
    <section id="formats" aria-labelledby="formats-title" className="py-section">
      <div className="container-site">
        <div className="mb-[clamp(48px,6vw,80px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <div className="flex min-w-0 max-w-[780px] flex-col gap-[26px]">
            <Eyebrow index={f.index} label={f.label} animated />
            <LineTitle
              id="formats-title"
              lines={f.title}
              className="font-display text-h2 leading-none font-medium tracking-[-0.035em]"
            />
          </div>
          <p className="sx-txt m-0 max-w-[420px] text-[17px] leading-[1.6] text-muted text-pretty">
            {f.intro}
          </p>
        </div>
        <div className="start-grid start-grid-3">
          {f.items.map((format) => (
            <FormatCard key={format.title} format={format} />
          ))}
        </div>
      </div>
    </section>
  );
}

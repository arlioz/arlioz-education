import { type CSSProperties } from 'react';
import { type SiteContent } from '@/content/types';

/**
 * Key figures under the hero (the figures half of arlioz.be's ClientsBand): the rule
 * draws in, then each figure rises from under its mask, one after the other.
 */
export function Stats({ content }: { content: SiteContent }) {
  const { stats } = content;
  return (
    <section aria-label={stats.label} className="border-t border-line py-[clamp(24px,2.8vw,36px)]">
      <div className="container-site flex flex-col gap-[clamp(20px,2.4vw,32px)]">
        <span aria-hidden="true" className="rv-bar block h-px bg-line" />
        <dl className="stats m-0">
          {stats.items.map((stat, i) => (
            <div key={stat.label} className="stat">
              <dt className="label-mono-sm text-muted-3">{stat.label}</dt>
              <dd className="m-0 font-display text-[clamp(36px,3.6vw,56px)] leading-none font-medium tracking-[-0.04em] text-paper">
                <span className="lm" style={{ '--lo': `${i * 40}px` } as CSSProperties}>
                  <span className="lm-in">{stat.value}</span>
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

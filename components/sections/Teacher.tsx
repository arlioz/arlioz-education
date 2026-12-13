import Image from 'next/image';
import { type SiteContent } from '@/content/types';
import { schoolLogos } from '@/content/media';
import { LogoRow } from '@/components/ui/BrandLogo';
import { Chips } from '@/components/ui/Chips';
import { Eyebrow } from '@/components/ui/Eyebrow';

/**
 * Who teaches: arlioz.be's team profile card, for Guy alone. The title and intro sit on
 * the left, the card on the right; they stack on narrow screens.
 */
export function Teacher({ content }: { content: SiteContent }) {
  const { teacher } = content;
  const member = teacher.member;
  return (
    <section
      id="enseignant"
      aria-labelledby="teacher-title"
      className="border-y border-line bg-ink-2 py-section"
    >
      <div className="container-site">
        <div className="teacher-grid">
          <div className="rv flex min-w-0 flex-col gap-[26px] self-start">
            <Eyebrow index={teacher.index} label={teacher.label} />
            <h2
              id="teacher-title"
              className="m-0 font-display text-h2 leading-none font-medium tracking-[-0.035em] text-balance"
            >
              {teacher.title}
            </h2>
            <p className="m-0 max-w-[30ch] font-display text-[clamp(22px,2.2vw,30px)] leading-[1.3] font-normal tracking-[-0.02em] text-paper-2 text-pretty">
              {teacher.intro}
            </p>
          </div>

          <article className="tcard card-hover hx-green relative rounded-card border border-line-2 bg-surface">
            <div className="hx" aria-hidden="true" />
            <div className="hx-line" aria-hidden="true" />

            <div className="tcard-photo relative overflow-hidden rounded-[18px] bg-surface-2">
              {member.photo ? (
                <Image
                  src={member.photo.src}
                  alt={member.photo.alt}
                  fill
                  sizes="(max-width: 720px) 112px, (max-width: 1080px) 240px, 300px"
                  quality={85}
                  className="photo-zoom object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-surface-2 font-display text-[clamp(40px,5vw,72px)] leading-none font-medium tracking-[-0.06em] text-paper/12"
                >
                  {member.initials}
                </span>
              )}
            </div>

            <div className="tcard-head relative flex min-w-0 flex-col gap-2.5">
              <p className="tcard-role hx-tag label-mono-sm m-0 w-fit rounded-pill border border-green-light/32 px-3 py-1.5 text-green-light">
                {member.role}
              </p>
              <h3 className="m-0 font-display text-member leading-[1.05] font-medium tracking-[-0.03em]">
                {member.name}
              </h3>
            </div>

            <div className="tcard-body relative flex min-w-0 flex-col gap-5">
              <p className="m-0 text-[16.5px] leading-[1.6] text-muted">{member.text}</p>
              <Chips items={member.tags} className="mt-auto" />
            </div>
          </article>
        </div>

        {/* As under arlioz.be's team cards: where the experience comes from, as logos. */}
        <div className="mt-[clamp(56px,7vw,96px)] flex flex-col items-center gap-[clamp(24px,3vw,36px)] border-t border-line pt-[clamp(40px,5vw,64px)]">
          <p className="label-mono m-0 text-center text-muted-3">{teacher.schools}</p>
          <LogoRow logos={schoolLogos} className="logo-row-schools text-muted-2" />
        </div>
      </div>
    </section>
  );
}

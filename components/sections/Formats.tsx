import { BOOKING_HREF, fr } from "@/content/fr";
import { Reveal } from "../Reveal";
import { Arrow, Check, Eyebrow, SectionHead } from "../ui";

const t = fr.formats;

export function Formats() {
  return (
    <section id="formats" aria-labelledby="formats-title" className="py-[var(--spacing-section)]">
      <div className="wrap">
        <Eyebrow index={3} label={t.eyebrow} />
        <SectionHead id="formats-title" title={t.title} lead={t.lead} />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.items.map((f, i) => (
            <Reveal
              as="article"
              key={f.title}
              delay={i * 0.07}
              className={`card flex flex-col p-8 sm:p-9 ${
                f.featured ? "border-green-text/25 bg-linear-to-b from-green/5 to-white to-40%" : ""
              }`}
            >
              <h3 className="h-display text-[28px] leading-[1.1] tracking-[-0.04em]">{f.title}</h3>
              <p className="mt-2 font-mono text-xs font-medium tracking-[0.12em] text-muted-3 uppercase">{f.meta}</p>
              <p className="my-5 text-muted">{f.text}</p>
              <ul className="mb-8 grid gap-3 border-t border-line pt-5">
                {f.points.map((p) => (
                  <li key={p} className="flex items-baseline gap-3">
                    <span className="translate-y-0.5 text-green-text">
                      <Check />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <a className={`btn mt-auto self-start ${f.featured ? "btn-primary" : "btn-ghost"}`} href={BOOKING_HREF}>
                {f.cta} {f.featured && <Arrow />}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { fr } from "@/content/fr";
import { Reveal } from "../Reveal";

export function Stats() {
  return (
    <section aria-label="En chiffres" className="border-y border-line">
      <dl className="wrap grid sm:grid-cols-3">
        {fr.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.07}
            className="flex items-baseline justify-center gap-3.5 border-line py-7 not-first:border-t sm:py-8 sm:not-first:border-t-0 sm:not-first:border-l"
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-[clamp(32px,3.2vw,46px)] leading-none font-medium tracking-[-0.04em]">
              {s.value}
            </dd>
            <dd aria-hidden="true" className="max-w-[16ch] text-[15px] leading-snug text-muted">
              {s.label}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

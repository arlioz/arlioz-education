import { fr } from "@/content/fr";
import { DotField } from "../DotField";
import { BookingButton } from "../ui";

const t = fr.hero;

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[min(100dvh,860px)] flex-col items-center justify-center overflow-clip px-[var(--spacing-gutter)] pt-[140px] pb-[90px] text-center"
    >
      <DotField className="absolute inset-0 size-full" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="glass rise inline-flex items-center gap-3 py-1.5 pr-4 pl-1.5 text-left text-[13px] font-medium sm:pr-[18px] sm:text-[15px]">
          <span
            aria-hidden="true"
            className="grid size-[34px] place-items-center rounded-full bg-linear-135 from-green to-green-text font-display text-[13px] font-semibold text-white"
          >
            {t.initials}
          </span>
          {t.who}
        </p>

        <h1
          id="hero-title"
          className="h-display mt-11 max-w-[22ch] text-[clamp(40px,5.4vw,78px)] leading-[1.02] lg:max-w-none"
        >
          {t.lines.map((segments, i) => (
            <span key={i} className="line">
              <span className="line-in lg:whitespace-nowrap">
                {segments.map((s, j) =>
                  "hl" in s && s.hl ? (
                    <em key={j} className={`hl hl-${s.hl}`}>
                      {s.text}
                    </em>
                  ) : (
                    <span key={j}>{s.text}</span>
                  ),
                )}
              </span>
            </span>
          ))}
        </h1>

        <p className="rise mt-7 max-w-[560px] text-[clamp(17px,1.4vw,19px)] text-muted [animation-delay:.35s]">
          {t.sub}
        </p>

        <div className="rise mt-10 flex flex-wrap justify-center gap-3 [animation-delay:.5s]">
          <BookingButton label={t.primary} />
          <a className="btn btn-ghost" href={t.secondary.href}>
            {t.secondary.label}
          </a>
        </div>

        <p className="rise mt-9 flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.12em] text-muted-3 uppercase [animation-delay:.65s]">
          <span className="flex gap-1" aria-hidden="true">
            <i className="size-1.5 rounded-full bg-orange" />
            <i className="size-1.5 rounded-full bg-blue" />
            <i className="size-1.5 rounded-full bg-green" />
          </span>
          {t.proof}
        </p>
      </div>
    </section>
  );
}

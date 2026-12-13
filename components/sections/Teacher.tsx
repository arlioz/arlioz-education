import { fr } from "@/content/fr";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../ui";

const t = fr.teacher;

export function Teacher() {
  return (
    <section
      id="enseignant"
      aria-labelledby="enseignant-title"
      className="border-y border-line bg-ink-2 py-[var(--spacing-section)]"
    >
      <div className="wrap">
        <Eyebrow index={4} label={t.eyebrow} />
        <Reveal className="card grid items-start gap-8 p-6 sm:p-8 md:grid-cols-[280px_1fr] md:gap-12">
          {/* Emplacement photo : remplacer par <Image src="/guy.jpg" … /> quand la photo est disponible. */}
          <div
            role="img"
            aria-label={t.photoAlt}
            className="grid aspect-[4/5] max-w-[240px] place-items-center rounded-[18px] bg-linear-160 from-[#e6ebf2] to-[#cfd7e3] font-display text-5xl font-medium tracking-[-0.04em] text-white md:max-w-none"
          >
            {fr.hero.initials}
          </div>
          <div>
            <p className="inline-block rounded-full border border-green-text/25 px-3 py-1.5 font-mono text-xs font-medium tracking-[0.1em] text-green-text uppercase">
              {t.role}
            </p>
            <h2 id="enseignant-title" className="h-display mt-4 mb-[18px] text-[clamp(32px,3vw,40px)] leading-[1.05]">
              {t.name}
            </h2>
            <p className="max-w-[58ch] text-[17px] text-muted">{t.bio}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {t.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line-3 px-3.5 py-[7px] font-mono text-[13px] font-medium">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

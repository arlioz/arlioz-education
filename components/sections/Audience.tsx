import { fr } from "@/content/fr";
import { Reveal } from "../Reveal";
import { ArrowDown, Eyebrow, Icon, SectionHead } from "../ui";

const t = fr.audience;

export function Audience() {
  return (
    <section id="public" aria-labelledby="public-title" className="py-[var(--spacing-section)]">
      <div className="wrap">
        <Eyebrow index={1} label={t.eyebrow} />
        <SectionHead id="public-title" title={t.title} lead={t.lead} />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal as="article" key={item.title} delay={i * 0.07} className={`card card-tone tone-${item.tone} p-8 sm:p-9`}>
              <span className="grid size-12 place-items-center rounded-[var(--radius-tile)] bg-[color-mix(in_srgb,var(--tone)_14%,#fff)] text-[var(--tone-text)]">
                <Icon name={item.icon} />
              </span>
              <h3 className="h-display mt-6 mb-3 text-[26px] leading-[1.15] tracking-[-0.035em]">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
              <p className="mt-5 border-t border-line pt-5 font-medium">
                <span className="mb-2 block text-[var(--tone-text)]">
                  <ArrowDown />
                </span>
                {item.outcome}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

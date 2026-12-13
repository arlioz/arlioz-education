import { fr } from "@/content/fr";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../ui";

const t = fr.faq;

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[var(--spacing-section)]">
      <div className="wrap">
        <Eyebrow index={5} label={t.eyebrow} />
        <Reveal as="h2" id="faq-title" className="h2 mb-14">
          {t.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Reveal>
        <Reveal className="max-w-[900px]">
          {t.items.map((item) => (
            <details key={item.q} className="faq-item border-b border-line-3">
              <summary className="flex min-h-11 items-center justify-between gap-6 py-6 font-display text-[clamp(19px,1.8vw,22px)] leading-tight font-medium tracking-[-0.03em]">
                {item.q}
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p className="max-w-[68ch] pr-12 pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

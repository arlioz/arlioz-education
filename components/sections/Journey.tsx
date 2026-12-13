"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { fr } from "@/content/fr";
import { Check, Eyebrow, SectionHead } from "../ui";

const t = fr.journey;

/**
 * Animation principale du site : la ligne verticale se remplit au scroll
 * et chaque étape passe au vert quand le milieu de l'écran l'atteint.
 */
export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    // Une étape est « atteinte » dès que la progression dépasse son point de départ.
    setReached(Math.min(t.steps.length, Math.floor(p * t.steps.length + 0.15)));
  });

  return (
    <section
      id="parcours"
      aria-labelledby="parcours-title"
      className="border-y border-line bg-ink-2 py-[var(--spacing-section)]"
    >
      <div className="wrap">
        <Eyebrow index={2} label={t.eyebrow} />
        <SectionHead id="parcours-title" title={t.title} lead={t.lead} />

        <ol ref={list} className="relative">
          <span aria-hidden="true" className="absolute top-[62px] bottom-[62px] left-[21px] w-0.5 bg-line-3">
            <motion.span
              className="absolute inset-0 origin-top bg-linear-to-b from-green via-blue via-60% to-orange"
              style={{ scaleY: fill }}
            />
          </span>

          {t.steps.map((s, i) => {
            const on = i < reached;
            return (
              <li
                key={s.title}
                className="relative grid grid-cols-[44px_1fr] gap-x-5 gap-y-4 border-b border-line py-10 last:border-b-0 md:grid-cols-[44px_1fr_1.2fr_1fr] md:gap-8"
              >
                <span
                  className={`relative z-10 grid size-11 place-items-center rounded-full border font-mono text-[13px] font-medium transition-colors duration-400 ${
                    on ? "border-green-text bg-green-text text-white" : "border-line-5 bg-white text-muted-3"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="h-display pt-1.5 text-[clamp(24px,2.2vw,30px)] leading-[1.1] tracking-[-0.035em]">
                  {s.title}
                </h3>
                <p className="col-start-2 text-muted md:col-start-auto md:pt-2">{s.text}</p>
                <div className="col-start-2 rounded-2xl border border-green-text/18 bg-green/6 px-5 py-[18px] md:col-start-auto">
                  <p className="mb-1.5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-green-text uppercase">
                    <Check className="size-3.5" />
                    {t.outcomeLabel}
                  </p>
                  <p className="leading-[1.45] font-medium">{s.outcome}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

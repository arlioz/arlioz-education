"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BOOKING_HREF, fr } from "@/content/fr";
import { Arrow } from "./ui";

const t = fr.nav;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenu"
        className="btn btn-ghost fixed top-4 left-4 z-[60] -translate-y-24 focus:translate-y-0"
      >
        {t.skip}
      </a>

      <header className="fixed inset-x-0 top-4 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-[var(--spacing-gutter)]">
          <a href="#" className="glass flex h-[52px] items-center gap-2.5 pr-4 pl-2.5 no-underline" aria-label={t.home}>
            <Image src="/logo.png" alt="" width={30} height={30} priority />
            <span className="font-display text-[19px] font-semibold tracking-[-0.03em]">arlioz</span>
            <span className="rounded-full bg-green/12 px-2 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-green-text uppercase">
              {t.badge}
            </span>
          </a>

          <span className="flex-1" />

          <a
            href={BOOKING_HREF}
            className={`btn btn-primary hidden transition-[opacity,translate] duration-400 sm:inline-flex ${
              scrolled ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1.5 opacity-0"
            }`}
            tabIndex={scrolled ? 0 : -1}
            aria-hidden={!scrolled}
          >
            {t.cta} <Arrow />
          </a>

          <nav className="glass hidden h-[52px] items-center gap-0.5 p-[5px] md:flex" aria-label="Langue">
            {t.langs.map((l) =>
              l.current ? (
                <span
                  key={l.code}
                  aria-current="true"
                  title={l.label}
                  className="grid size-[42px] place-items-center rounded-full bg-paper/8 font-mono text-xs font-medium tracking-[0.06em]"
                >
                  {l.code}
                </span>
              ) : (
                <span
                  key={l.code}
                  title={l.label}
                  className="grid size-[42px] place-items-center rounded-full font-mono text-xs font-medium tracking-[0.06em] text-muted-3/70"
                >
                  {l.code}
                </span>
              ),
            )}
          </nav>

          <button
            ref={menuBtn}
            type="button"
            className="glass flex h-[52px] items-center gap-3.5 px-[22px] text-base font-medium"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only sm:not-sr-only">{open ? t.close : t.menu}</span>
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" className="overflow-visible">
              <path
                d={open ? "M2 1l14 12M2 13L16 1" : "M0 1h18M0 7h18M0 13h18"}
                stroke="currentColor"
                strokeWidth="1.6"
                className="transition-[d] duration-300"
              />
            </svg>
          </button>
        </div>
      </header>

      <div
        id="menu"
        // La visibilité n'est animée qu'à la fermeture, sinon le premier lien ne peut pas recevoir le focus à l'ouverture.
        className={`fixed inset-0 z-40 bg-ink-2 duration-700 ease-[var(--ease-out-expo)] ${
          open
            ? "visible transition-[clip-path] [clip-path:circle(150%_at_calc(100%-80px)_42px)]"
            : "invisible transition-[clip-path,visibility] [clip-path:circle(0px_at_calc(100%-80px)_42px)]"
        }`}
        inert={!open}
      >
        <nav aria-label="Principal" className="wrap flex h-full flex-col justify-center pt-24 pb-12">
          <ul className="grid gap-1">
            {t.links.map((l, i) => (
              <li key={l.href} className="border-b border-line-3">
                <a
                  ref={i === 0 ? firstLink : undefined}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-6 py-4 no-underline"
                >
                  <span className="font-mono text-[13px] text-muted-3">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-display text-[clamp(32px,5vw,64px)] leading-none transition-colors group-hover:text-green-text">
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <a className="btn btn-primary" href={BOOKING_HREF} onClick={() => setOpen(false)}>
              {t.cta} <Arrow />
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

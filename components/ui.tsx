import { BOOKING_HREF } from "@/content/fr";
import { Reveal } from "./Reveal";

/* Icônes SVG (trait 1.6, style Lucide) */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function Check({ className = "size-[15px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}

export function ArrowDown() {
  return (
    <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M8 2v12M3 9l5 5 5-5" />
    </svg>
  );
}

const icons = {
  cap: (
    <>
      <path d="M3 9l9-5 9 5-9 5-9-5z" />
      <path d="M7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />
    </>
  ),
  school: (
    <>
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </>
  ),
};

export type IconName = keyof typeof icons;

export function Icon({ name }: { name: string }) {
  return (
    <svg className="size-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {icons[name as IconName]}
    </svg>
  );
}

/* Boutons */
export function BookingButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a className={`btn btn-primary ${className}`} href={BOOKING_HREF}>
      {label} <Arrow />
    </a>
  );
}

/* « 01 —— POUR QUI » */
export function Eyebrow({ index, label }: { index: number; label: string }) {
  return (
    <Reveal as="p" className="eyebrow">
      <span className="tracking-[0.04em] text-paper">{String(index).padStart(2, "0")}</span>
      <span className="h-px w-7 bg-line-5" aria-hidden="true" />
      {label}
    </Reveal>
  );
}

/* En-tête de section : titre à gauche, chapeau à droite */
export function SectionHead({ title, lead, id }: { title: string[]; lead?: string; id: string }) {
  return (
    <div className="mb-14 grid items-end gap-6 md:mb-[72px] md:grid-cols-[1.4fr_1fr] md:gap-10">
      <Reveal as="h2" className="h2" id={id}>
        {title.map((t, i) => (
          <span key={i} className="block">
            {t}
          </span>
        ))}
      </Reveal>
      {lead && (
        <Reveal as="p" delay={0.07} className="max-w-[44ch] text-[17px] text-muted md:justify-self-end">
          {lead}
        </Reveal>
      )}
    </div>
  );
}

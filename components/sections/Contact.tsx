import { CONTACT_EMAIL, fr } from "@/content/fr";
import { Reveal } from "../Reveal";
import { BookingButton } from "../ui";

const t = fr.contact;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-center">
      <Reveal as="h2" id="contact-title" className="h2 mx-auto max-w-[14ch] text-[clamp(48px,7vw,104px)]">
        {t.title}
      </Reveal>
      <Reveal as="p" delay={0.07} className="mx-auto mt-6 mb-10 max-w-[46ch] text-[clamp(17px,1.4vw,19px)] text-muted">
        {t.text}
      </Reveal>
      <Reveal delay={0.14} className="flex flex-col items-center gap-5">
        <BookingButton label={t.cta} />
        <p className="text-[15px] text-muted">
          {t.or}{" "}
          <a className="font-medium text-paper underline decoration-line-5 underline-offset-4 hover:decoration-paper" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </Reveal>
    </section>
  );
}

import { fr } from "@/content/fr";

const t = fr.footer;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap justify-between gap-4 py-7 text-sm text-muted-3">
        <p>
          © {2026} {t.line}
        </p>
        <a className="underline decoration-line-5 underline-offset-4 hover:text-paper" href={t.parent.href}>
          {t.parent.label}
        </a>
      </div>
    </footer>
  );
}

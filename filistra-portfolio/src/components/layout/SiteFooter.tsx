import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-outline bg-secondary">
      <div className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin">
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-outline pb-gutter-2xl md:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm md:col-span-5">
            <p className="font-headline text-headline-md uppercase tracking-wider text-on-surface">
              Foto Filistra
            </p>
            <p className="max-w-sm font-body text-body-sm text-on-surface-variant">
              Nezavisni studio za umetničku i editorijalnu fotografiju iz Titela. Dostupni za snimanja
              širom Srbije i Evrope.
            </p>
          </div>

          <nav aria-label="Navigacija u podnožju" className="flex flex-col gap-gutter-sm md:col-span-2">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Navigacija</p>
            <a className="font-body text-body-sm text-on-surface hover:text-on-surface-variant" href="/">Početna</a>
            <a className="font-body text-body-sm text-on-surface hover:text-on-surface-variant" href="/portfolio">Portfolio</a>
            <a className="font-body text-body-sm text-on-surface hover:text-on-surface-variant" href="/o-nama">O nama</a>
            <a className="font-body text-body-sm text-on-surface hover:text-on-surface-variant" href="/#pricing">Cenovnik</a>
            <a className="font-body text-body-sm text-on-surface hover:text-on-surface-variant" href="/#contact">Kontakt</a>
          </nav>

          <address className="flex flex-col gap-gutter-sm not-italic md:col-span-3">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Kontakt studija</p>
            <a className="font-body text-body-sm text-on-surface" href="mailto:curcictl@hotmail.com">
              curcictl@hotmail.com
            </a>
            <a className="font-body text-body-sm tabular-nums text-on-surface" href="tel:+381638618622">
              +381 63 8618622
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">Glavna 36, 21240 Titel, Srbija</p>
          </address>

          <div className="flex flex-col gap-gutter-sm md:col-span-2">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Pratite nas</p>
            {[
              { label: 'Instagram', href: 'https://instagram.com/foto_filistra' },
              { label: 'Facebook', href: 'https://www.facebook.com/FotoFilistra' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-on-surface hover:text-on-surface-variant"
              >
                {social.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-gutter-sm pt-gutter-lg sm:flex-row sm:items-center">
          <p className="font-body text-body-sm text-on-surface-variant">© 2026 Foto Filistra. Sva prava zadržana.</p>
          <p className="font-label text-label-sm uppercase text-on-surface-variant">Umetnička i editorijalna fotografija</p>
        </div>
      </div>
    </footer>
  )
}

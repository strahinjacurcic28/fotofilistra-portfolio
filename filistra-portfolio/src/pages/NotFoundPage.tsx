import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Stranica nije pronađena — Foto Filistra'
  }, [])

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1360px] items-center px-gutter-lg py-gutter-2xl md:px-page-margin">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="mb-gutter-lg font-label text-label-sm uppercase text-on-surface-variant">Greška 404</p>
        <h1 className="mb-gutter-lg font-headline text-[48px] leading-[52px] text-on-surface md:text-[64px] md:leading-[68px]">
          Stranica nije pronađena
        </h1>
        <p className="mb-gutter-xl max-w-prose font-body text-body-lg text-on-surface-variant">
          Link koji ste otvorili ne postoji ili je premešten.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-sm border border-primary bg-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-primary transition-colors duration-200 hover:border-on-surface-variant hover:bg-on-surface-variant"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Nazad na početnu
        </Link>
      </div>
    </div>
  )
}

import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function IndividualGalleryPage() {
  useEffect(() => {
    document.title = 'Vila Aurelija — Foto Filistra'
  }, [])

  return (
    <>
      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg pb-gutter-2xl pt-gutter-xl md:px-page-margin">
        <div className="mb-gutter-lg">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant transition-colors duration-200 hover:text-on-surface"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Nazad na portfolio</span>
          </Link>
        </div>

        <div className="mb-gutter-2xl grid grid-cols-1 items-end gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm lg:col-span-7">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">
              Venčanja — Septembar 2025
            </p>
            <h1 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-xl md:leading-[68px]">
              Vila Aurelija, Val d’Orča
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Tri kasnoletnja dana na jugu Toskane. Zabeleženo na 120mm srednjeformatnom filmu i digitalno, prateći mirne
              jutarnje pripreme, kamene kolonade i večeru uz sveće pod maslinama.
            </p>
          </div>
        </div>

        <figure className="overflow-hidden border border-outline bg-surface-container">
          <img
            src="/images/placeholders/hero.svg"
            alt="Osunčana kamena terasa Vile Aurelije sa lanenim zavesama na jutarnjem vetru"
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>
      </section>

      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="flex flex-col gap-gutter-2xl md:gap-section">
          <div className="grid grid-cols-1 items-center gap-gutter-xl md:grid-cols-12">
            <figure className="flex flex-col gap-gutter-sm md:col-span-7">
              <div className="overflow-hidden border border-outline bg-surface-container">
                <img
                  src="/images/placeholders/wedding.svg"
                  alt="Par u šetnji ispod kamenih lukova"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Tabla 01 — Popodnevna šetnja duž zapadne kolonade, Val d’Orča.
              </figcaption>
            </figure>

            <figure className="flex flex-col gap-gutter-sm md:col-span-5">
              <div className="overflow-hidden border border-outline bg-surface-container">
                <img
                  src="/images/placeholders/wedding.svg"
                  alt="Ručno pisani zaveti pored maslinovih grančica i film rolni"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Tabla 02 — Jutarnji zaveti i 120mm film na travertinu.
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <figure className="flex flex-col gap-gutter-sm md:col-span-10 md:col-start-2">
              <div className="overflow-hidden border border-outline bg-surface-container">
                <img
                  src="/images/placeholders/wedding.svg"
                  alt="Večera uz sveće u dvorištu u sumrak"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Tabla 03 — Dvorišna večera osvetljena voštanim svećama dok se sumrak spuštao nad dolinom.
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 items-start gap-gutter-xl md:grid-cols-12">
            <figure className="flex flex-col gap-gutter-sm md:col-span-5">
              <div className="overflow-hidden border border-outline bg-surface-container">
                <img
                  src="/images/placeholders/portrait.svg"
                  alt="Mirni portret pored istočnog prozora pre ceremonije"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Tabla 04 — Tiha pauza kraj istočnog prozora pre dolaska gostiju.
              </figcaption>
            </figure>

            <figure className="mt-0 flex flex-col gap-gutter-sm md:col-span-6 md:col-start-7 md:mt-gutter-2xl">
              <div className="overflow-hidden border border-outline bg-surface-container">
                <img
                  src="/images/placeholders/architecture.svg"
                  alt="Osunčani svodovi i kameni pod unutar vile"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-on-surface-variant">
                Tabla 05 — Kasnopopodnevne senke duž centralne lođe vile.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin">
          <div className="grid grid-cols-1 gap-gutter-xl sm:grid-cols-2">
            <Link to="/portfolio" className="group flex flex-col items-start gap-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Prethodna kolekcija</span>
              </span>
              <span className="font-headline text-headline-md text-on-surface transition-colors duration-200 group-hover:text-on-surface-variant">
                Magla nad obalom — Pejzaži
              </span>
            </Link>

            <Link to="/portfolio" className="group flex flex-col items-start gap-gutter-xs sm:items-end sm:text-right">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant">
                <span>Sledeća kolekcija</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="font-headline text-headline-md text-on-surface transition-colors duration-200 group-hover:text-on-surface-variant">
                Travertin i glina — Komercijala
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg text-center">
          <p className="font-label text-label-sm uppercase text-on-surface-variant">Upit za snimanje</p>
          <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
            Planirate proslavu ili editorijalnu priču?
          </h2>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center border border-primary bg-primary px-gutter-2xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-primary transition-colors duration-200 hover:border-on-surface-variant hover:bg-on-surface-variant"
          >
            Proverite slobodne termine
          </Link>
        </div>
      </section>
    </>
  )
}

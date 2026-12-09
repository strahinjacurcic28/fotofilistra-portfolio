import { useEffect, type ReactNode } from 'react'

function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center border border-primary bg-primary px-gutter-2xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-primary transition-colors duration-200 hover:border-on-surface-variant hover:bg-on-surface-variant"
    >
      {children}
    </a>
  )
}

export function AboutPage() {
  useEffect(() => {
    document.title = 'O nama — Foto Filistra'
  }, [])

  return (
    <>
      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg pb-gutter-2xl pt-gutter-2xl md:px-page-margin md:pb-section">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-outline bg-surface-container">
              <img
                src="/images/placeholders/portrait.svg"
                alt="Jelena Marković, osnivačica i glavna fotografkinja studija Foto Filistra"
                className="aspect-[3/4] w-full object-cover"
              />
            </figure>
          </div>

          <div className="flex flex-col gap-gutter-lg pt-gutter-md lg:col-span-6 lg:col-start-7">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">
              Osnivačica i glavna fotografkinja
            </p>
            <h1 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-xl md:leading-[68px]">
              Jelena Marković
            </h1>
            <p className="max-w-prose font-body text-body-lg text-on-surface">
              Obrazovana u oblasti istorije umetnosti i analogne fotografije, Jelena je 2016. godine u Titelu osnovala
              studio Foto Filistra kako bi savremenoj fotografiji donela sporiji, galerijski pristup.
            </p>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Između mirnog ateljea pod Titelskim bregom i putovanja širom Srbije, Italije i centralne Evrope, svakom
              projektu — od intimnog venčanja do studije proizvoda — pristupa sa istom merom pažnje prema svetlu,
              teksturi i ljudskom prisustvu.
            </p>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Njen rad oslanja se na srednjeformatni 120mm film i digitalnu preciznost, stvarajući tople tonove krečnjaka,
              lana i prirodne kože koji dostojanstveno stare decenijama.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
            <div className="flex flex-col gap-gutter-sm lg:col-span-4">
              <p className="font-label text-label-sm uppercase text-on-surface-variant">Filozofija</p>
              <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
                Svetlo, mera i trajnost
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2 lg:col-span-8">
              <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
                <span className="tabular-nums font-label text-label-sm text-on-surface-variant">01</span>
                <h3 className="font-headline text-headline-md text-on-surface">Nenametljivo prisustvo</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Umesto režiranja svakog pokreta, posmatramo kako ljudi prirodno borave u prostoru i puštamo da se
                  iskreni trenuci sami dogode.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
                <span className="tabular-nums font-label text-label-sm text-on-surface-variant">02</span>
                <h3 className="font-headline text-headline-md text-on-surface">Taktilna arhivska izrada</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Svaka fotografija se ručno tonira kako bi sačuvala zrno filma, dubinu senki i fizičku trajnost štampe
                  na pamučnom papiru.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="grid grid-cols-1 items-center gap-gutter-xl md:grid-cols-12">
          <figure className="flex flex-col gap-gutter-sm md:col-span-7">
            <div className="overflow-hidden border border-outline bg-surface-container">
              <img
                src="/images/placeholders/studio.svg"
                alt="Radni sto studija Foto Filistra sa srednjeformatnim aparatom i monografijom"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="font-body text-body-sm text-on-surface-variant">
              Studio u Glavnoj ulici u Titelu — priprema arhivskih printova i ručno povezivanje monografija.
            </figcaption>
          </figure>

          <figure className="flex flex-col gap-gutter-sm md:col-span-5">
            <div className="overflow-hidden border border-outline bg-surface-container">
              <img
                src="/images/placeholders/architecture.svg"
                alt="Osunčani minimalistički galerijski prostor sa svodovima"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <figcaption className="font-body text-body-sm text-on-surface-variant">
              Izložbena studija — Nedelja dizajna u Milanu, 2024.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm lg:col-span-4">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Biografija</p>
            <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
              Iskustvo i priznanja
            </h2>
          </div>

          <div className="flex flex-col lg:col-span-8">
            {[
              ['Publikacije', 'Cereal Magazine, Kinfolk, Architectural Digest, Elle Decoration Srbija, Journal'],
              ['Izložbe', '„Tišina u kamenu“, samostalna izložba, Milano (2024) · „Jutro na Tisi“, grupna izložba, Novi Sad (2022)'],
              ['Obrazovanje', 'Akademija umetnosti u Novom Sadu — Odsek za fotografiju i vizuelne umetnosti (2014)'],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={`grid grid-cols-1 gap-gutter-md border-t border-outline py-gutter-lg sm:grid-cols-12 ${
                  index === 2 ? 'border-b' : ''
                }`}
              >
                <span className="font-label text-label-sm uppercase text-on-surface-variant sm:col-span-3">{label}</span>
                <p className="font-body text-body-md text-on-surface sm:col-span-9">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-lg text-center">
          <p className="font-label text-label-sm uppercase text-on-surface-variant">Upiti za snimanja</p>
          <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-xl md:leading-[68px]">
            Stvorimo nešto značajno.
          </h2>
          <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
            Dostupni smo za privatne portrete, venčanja i saradnje sa brendovima širom Srbije i Evrope.
          </p>
          <PrimaryLink href="/#contact">Stupite u kontakt</PrimaryLink>
        </div>
      </section>
    </>
  )
}

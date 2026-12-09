import { ArrowRight } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

const selectedWork = [
  {
    title: 'Vila Aurelija, Val d’Orča',
    category: 'Venčanja',
    image: '/images/placeholders/wedding.svg',
    alt: 'Mladenci u šetnji ispod osunčanog kamenog luka',
    wrapper: 'md:col-span-7',
    imageClass: 'aspect-[3/4]',
  },
  {
    title: 'Klara na jutarnjem svetlu',
    category: 'Portreti',
    image: '/images/placeholders/portrait.svg',
    alt: 'Editorijalni portret žene u lanenoj košulji pored prozora',
    wrapper: 'md:col-span-5 md:mt-gutter-2xl',
    imageClass: 'aspect-[3/4]',
  },
  {
    title: 'Travertin i glina',
    category: 'Komercijala',
    image: '/images/placeholders/product.svg',
    alt: 'Ručno rađena keramika i staklena boca na postolju od travertina',
    wrapper: 'md:col-span-5',
    imageClass: 'aspect-[3/4]',
  },
  {
    title: 'Magla nad obalom',
    category: 'Pejzaži',
    image: '/images/placeholders/landscape.svg',
    alt: 'Maglovite obale i mirna voda u zoru u mekim peščanim tonovima',
    wrapper: 'md:col-span-7 md:mt-gutter-xl',
    imageClass: 'aspect-[16/10]',
  },
]

const services = [
  ['Ljudi i portreti', 'Intimni studijski i ambijentalni portreti za umetnike, osnivače i privatne editorijalne priče.'],
  ['Venčanja', 'Celodnevno i višednevno praćenje proslava koje spaja dokumentarnu iskrenost i bezvremenski filmski izraz.'],
  ['Događaji i proslave', 'Diskretno beleženje atmosfere na otvaranjima izložbi, privatnim večerama i kulturnim okupljanjima.'],
  ['Komercijala i proizvodi', 'Taktilne fotografije proizvoda i kampanje za keramičare, parfimerije i ugostiteljske objekte.'],
  ['Arhitektura i prostori', 'Smerne studije svetla, materijala i tišine prostora za arhitekte, galerije i butik hotele.'],
]

const pricing = [
  {
    number: 'Paket 01',
    title: 'Portretna monografija',
    price: 'Od 280 €',
    description:
      'Tročasovno snimanje na prirodnom svetlu u studiju u Titelu ili na lokaciji, 45 odabranih fotografija i dva arhivska printa.',
  },
  {
    number: 'Paket 02',
    title: 'Venčani vikend',
    price: 'Od 1.400 €',
    description:
      'Deset sati fotografisanja na dan venčanja, rolne srednjeformatnog filma, privatna onlajn galerija i ručno rađena lanena kutija.',
    featured: true,
  },
  {
    number: 'Paket 03',
    title: 'Editorijal i prostor',
    price: 'Od 650 €',
    description:
      'Celodnevno fotografisanje arhitekture, enterijera ili proizvoda uz umetničko usmerenje, konsultacije i komercijalnu licencu.',
  },
]

function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center border border-primary bg-primary px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-primary transition-colors duration-200 hover:border-on-surface-variant hover:bg-on-surface-variant"
    >
      {children}
    </a>
  )
}

function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center border border-primary bg-transparent px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-surface transition-colors duration-200 hover:bg-surface-container"
    >
      {children}
    </a>
  )
}

function WithIconLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-gutter-sm border-b border-primary pb-gutter-xs font-label text-label-lg uppercase tracking-widest text-on-surface transition-colors duration-200 hover:text-on-surface-variant"
    >
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </a>
  )
}

export function HomePage() {
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    document.title = 'Foto Filistra — Studio za umetničku i editorijalnu fotografiju, Titel'
  }, [])

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const service = String(form.get('service') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Upit za snimanje — ${service || 'Foto Filistra'}`)
    const body = encodeURIComponent(`Ime i prezime: ${name}\nE-pošta: ${email}\nUsluga: ${service}\n\n${message}`)
    setFormStatus('Otvaramo vaš e-mail klijent sa pripremljenim upitom.')
    window.location.href = `mailto:zdravo@fotofilistra.rs?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg pb-gutter-2xl pt-gutter-xl md:px-page-margin md:pb-section md:pt-gutter-2xl">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="flex flex-col items-start gap-gutter-lg lg:col-span-5">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">
              Foto Filistra — Titel, Srbija
            </p>
            <h1 className="max-w-[620px] font-headline text-[32px] leading-[38px] tracking-[-0.25px] text-on-surface md:text-display-xl md:leading-[68px] md:tracking-[-0.5px]">
              Fotografija koja priča vašu priču.
            </h1>
            <p className="max-w-[560px] font-body text-body-lg text-on-surface-variant">
              Nezavisni fotografski studio iz Titela posvećen prirodnom svetlu i iskrenim kadrovima kroz portrete,
              venčanja, arhitekturu i predmete.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <PrimaryLink href="/portfolio">Istražite portfolio</PrimaryLink>
              <SecondaryLink href="#contact">Stupite u kontakt</SecondaryLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="overflow-hidden border border-outline bg-surface-container editorial-image-hover">
              <img
                src="/images/placeholders/hero.svg"
                alt="Osunčana kamena terasa sa lanenim zavesama na jutarnjem svetlu"
                className="editorial-image aspect-[16/10] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section id="studio" className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="lg:col-span-6 lg:order-1">
            <figure className="overflow-hidden border border-outline bg-surface-container">
              <img
                src="/images/placeholders/studio.svg"
                alt="Srednjeformatni film aparat i lanena monografija na osunčanom stolu studija"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-5 lg:col-start-8 lg:order-2">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">O studiju</p>
            <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
              Tiho posmatranje, oblikovano da traje.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Osnovan 2016. godine u Titelu od strane Jelene Marković, studio Foto Filistra spaja rad na srednjeformatnom
              filmu i savremenu digitalnu preciznost. Bilo da beležimo intimnu proslavu kraj Tise ili oblikujemo tihu mrtvu
              prirodu za lokalne zanatlije, naš pristup ostaje nenametljiv i duboko ličan.
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              Svaki projekat gradimo kao pažljivo uređenu monografiju — vođenu prirodnim svetlom, proporcijom prostora i
              iskrenim ljudskim prisustvom.
            </p>
          </div>
        </div>
      </section>

      <section id="selected-work" className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="mb-gutter-2xl flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Izabrani radovi</p>
            <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
              Kurirane kolekcije
            </h2>
          </div>
          <WithIconLink href="/portfolio">Pogledaj ceo portfolio</WithIconLink>
        </div>

        <div className="grid grid-cols-1 items-start gap-gutter-xl md:grid-cols-12 md:gap-gutter-2xl">
          {selectedWork.map((work) => (
            <article key={work.title} className={work.wrapper}>
              <a href="/portfolio" className="editorial-image-hover group flex flex-col gap-gutter-md">
                <div className="w-full overflow-hidden border border-outline bg-surface-container">
                  <img
                    src={work.image}
                    alt={work.alt}
                    className={`editorial-image w-full object-cover ${work.imageClass}`}
                  />
                </div>
                <header className="flex items-baseline justify-between gap-gutter-md border-b border-outline pb-gutter-md pt-gutter-xs">
                  <h3 className="font-headline text-headline-md text-on-surface transition-colors duration-200 group-hover:text-on-surface-variant">
                    {work.title}
                  </h3>
                  <p className="font-label text-label-sm uppercase text-on-surface-variant">{work.category}</p>
                </header>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-outline bg-surface-container">
        <div className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
            <div className="flex flex-col gap-gutter-md lg:col-span-4">
              <p className="font-label text-label-sm uppercase text-on-surface-variant">Discipline</p>
              <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
                Usluge fotografisanja
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Prilagođeni angažmani za privatne klijente, arhitektonske studije i pažljivo građene brendove u Srbiji i inostranstvu.
              </p>
            </div>

            <div className="flex flex-col lg:col-span-8">
              {services.map(([title, description], index) => (
                <div
                  key={title}
                  className={`grid grid-cols-1 gap-gutter-md border-t border-outline py-gutter-lg md:grid-cols-12 md:items-baseline ${
                    index === services.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="tabular-nums font-label text-label-sm text-on-surface-variant md:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface md:col-span-5">{title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant md:col-span-6">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-2xl">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-outline bg-surface-container">
              <img
                src="/images/placeholders/portrait.svg"
                alt="Portret fotografkinje Jelene Marković sa srednjeformatnim aparatom"
                className="aspect-[3/4] w-full object-cover"
              />
            </figure>
          </div>

          <div className="flex flex-col items-start gap-gutter-lg lg:col-span-6 lg:col-start-7">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Fotograf</p>
            <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
              Jelena Marković
            </h2>
            <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
              „Fotografišem da bih sačuvala tihu težinu trenutka — način na koji popodnevno svetlo klizi preko kamena, ili
              neizgovorenu pauzu pred sam početak slavlja.“
            </p>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Tokom protekle decenije, Jelenini radovi objavljivani su u domaćim i evropskim magazinima, spajajući rad u
              matičnom studiju u Titelu sa angažmanima širom Vojvodine, Beograda i Mediterana.
            </p>
            <WithIconLink href="/o-nama">Pročitaj priču studija</WithIconLink>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-[1360px] border-b border-outline px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="mb-gutter-2xl flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">Ulaganje</p>
            <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-lg md:leading-[54px]">
              Paketi fotografisanja
            </h2>
          </div>
          <WithIconLink href="#contact">Istraži sve pakete</WithIconLink>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-xl md:grid-cols-3">
          {pricing.map((item) => (
            <article
              key={item.title}
              className={`flex h-full flex-col justify-between gap-gutter-lg border border-outline p-gutter-xl ${
                item.featured ? 'bg-surface-container' : 'bg-surface'
              }`}
            >
              <header className="flex flex-col gap-gutter-sm border-b border-outline pb-gutter-md">
                <p className="font-label text-label-sm uppercase text-on-surface-variant">{item.number}</p>
                <h3 className="font-headline text-headline-md text-on-surface">{item.title}</h3>
                <p className="tabular-nums font-headline text-headline-sm text-on-surface">{item.price}</p>
              </header>
              <p className="flex-1 font-body text-body-md text-on-surface-variant">{item.description}</p>
              <a
                href="#contact"
                className="inline-flex w-fit items-center gap-gutter-sm border-b border-primary pb-gutter-xs font-label text-label-lg uppercase tracking-widest text-on-surface transition-colors duration-200 hover:text-on-surface-variant"
              >
                Pošalji upit
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1360px] px-gutter-lg py-gutter-2xl md:px-page-margin md:py-section">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-lg text-center">
          <p className="font-label text-label-sm uppercase text-on-surface-variant">Otvoreni termini za 2026. i 2027.</p>
          <h2 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-xl md:leading-[68px]">
            Stvorimo nešto značajno.
          </h2>
          <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
            Podelite sa nama datum, lokaciju i vašu viziju. Odgovaramo na sve upite u roku od četrdeset osam sati.
          </p>
          <form onSubmit={handleContactSubmit} className="grid w-full max-w-2xl grid-cols-1 gap-gutter-md pt-gutter-sm text-left md:grid-cols-2">
            <label className="flex flex-col gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant">
              Ime i prezime
              <input
                name="name"
                required
                autoComplete="name"
                className="min-h-12 border border-outline bg-surface px-gutter-md font-body text-body-md normal-case text-on-surface outline-none transition-colors focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant">
              E-pošta
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="min-h-12 border border-outline bg-surface px-gutter-md font-body text-body-md normal-case text-on-surface outline-none transition-colors focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant md:col-span-2">
              Vrsta snimanja
              <select
                name="service"
                required
                defaultValue=""
                className="min-h-12 border border-outline bg-surface px-gutter-md font-body text-body-md normal-case text-on-surface outline-none transition-colors focus:border-primary"
              >
                <option value="" disabled>Izaberite uslugu</option>
                <option>Ljudi i portreti</option>
                <option>Venčanja</option>
                <option>Događaji i proslave</option>
                <option>Komercijala i proizvodi</option>
                <option>Arhitektura i prostori</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant md:col-span-2">
              Poruka
              <textarea
                name="message"
                required
                rows={5}
                className="resize-y border border-outline bg-surface px-gutter-md py-gutter-md font-body text-body-md normal-case text-on-surface outline-none transition-colors focus:border-primary"
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center border border-primary bg-primary px-gutter-2xl py-gutter-md font-label text-label-lg uppercase tracking-widest text-on-primary transition-colors duration-200 hover:border-on-surface-variant hover:bg-on-surface-variant"
              >
                Započnite razgovor
              </button>
              {formStatus && (
                <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant" role="status">
                  {formStatus}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

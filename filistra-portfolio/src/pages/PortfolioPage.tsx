import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type Category = 'all' | 'portraits' | 'weddings' | 'events' | 'landscapes' | 'commercial' | 'architecture'

interface Plate {
  title: string
  category: Exclude<Category, 'all'>
  categoryLabel: string
  image: string
  alt: string
  wrapper: string
  aspect: string
  fullCollection?: boolean
}

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'Svi radovi' },
  { value: 'portraits', label: 'Ljudi i portreti' },
  { value: 'weddings', label: 'Venčanja' },
  { value: 'events', label: 'Događaji i proslave' },
  { value: 'landscapes', label: 'Priroda i pejzaži' },
  { value: 'commercial', label: 'Komercijala i proizvodi' },
  { value: 'architecture', label: 'Arhitektura i prostori' },
]

const plates: Plate[] = [
  {
    title: 'Vila Aurelija — Val d’Orča',
    category: 'weddings',
    categoryLabel: 'Venčanja',
    image: '/images/placeholders/wedding.svg',
    alt: 'Par u šetnji ispod osunčanog kamenog luka',
    wrapper: 'md:col-span-6',
    aspect: 'aspect-[3/4]',
    fullCollection: true,
  },
  {
    title: 'Klara na jutarnjem svetlu',
    category: 'portraits',
    categoryLabel: 'Ljudi i portreti',
    image: '/images/placeholders/portrait.svg',
    alt: 'Editorijalni portret Klare pored osunčanog prozora',
    wrapper: 'md:col-span-5 md:col-start-8 md:mt-gutter-2xl',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Magla nad obalom',
    category: 'landscapes',
    categoryLabel: 'Priroda i pejzaži',
    image: '/images/placeholders/landscape.svg',
    alt: 'Maglovite litice i mirno more u zoru',
    wrapper: 'md:col-span-8',
    aspect: 'aspect-[16/9]',
  },
  {
    title: 'Travertin i glina',
    category: 'commercial',
    categoryLabel: 'Komercijala i proizvodi',
    image: '/images/placeholders/product.svg',
    alt: 'Ručno rađena keramika i ćilibarno staklo na travertinu',
    wrapper: 'md:col-span-4',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Fondacija Solis',
    category: 'architecture',
    categoryLabel: 'Arhitektura i prostori',
    image: '/images/placeholders/architecture.svg',
    alt: 'Minimalistički galerijski prostor sa svodovima i popodnevnim svetlom',
    wrapper: 'md:col-span-5',
    aspect: 'aspect-[3/4]',
  },
  {
    title: 'Letnja večera u dvorištu',
    category: 'events',
    categoryLabel: 'Događaji i proslave',
    image: '/images/placeholders/wedding.svg',
    alt: 'Večera uz sveće u dvorištu u sumrak',
    wrapper: 'md:col-span-7 md:mt-gutter-xl',
    aspect: 'aspect-[3/2]',
  },
  {
    title: 'Tišina Sijene',
    category: 'weddings',
    categoryLabel: 'Venčanja',
    image: '/images/placeholders/wedding.svg',
    alt: 'Maslinove grančice, ručno pisani zaveti i film rolne na kamenom stolu',
    wrapper: 'md:col-span-6',
    aspect: 'aspect-[3/2]',
  },
  {
    title: 'Terasa palate, Noto',
    category: 'architecture',
    categoryLabel: 'Arhitektura i prostori',
    image: '/images/placeholders/architecture.svg',
    alt: 'Mediteranska kamena terasa sa lanenim zavesama na jutarnjem svetlu',
    wrapper: 'md:col-span-6',
    aspect: 'aspect-[3/2]',
  },
]

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  const visiblePlates = activeCategory === 'all'
    ? plates
    : plates.filter((plate) => plate.category === activeCategory)

  const closeLightbox = () => {
    setLightboxIndex(null)
    window.requestAnimationFrame(() => returnFocusRef.current?.focus())
  }

  const showPrevious = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null
      return (current - 1 + visiblePlates.length) % visiblePlates.length
    })
  }, [visiblePlates.length])

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null
      return (current + 1) % visiblePlates.length
    })
  }, [visiblePlates.length])

  useEffect(() => {
    document.title = 'Portfolio — Foto Filistra'
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, showNext, showPrevious])

  const openLightbox = (plate: Plate) => {
    returnFocusRef.current = document.activeElement as HTMLElement
    const index = visiblePlates.findIndex((item) => item.title === plate.title)
    setLightboxIndex(index)
  }

  const handleLightboxKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') closeLightbox()
  }

  const activePlate = lightboxIndex === null ? null : visiblePlates[lightboxIndex]

  return (
    <>
      <section className="mx-auto max-w-[1360px] px-gutter-lg pb-gutter-xl pt-gutter-2xl md:px-page-margin">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm lg:col-span-7">
            <p className="font-label text-label-sm uppercase text-on-surface-variant">
              Arhiva i izložbe — 2016–2026
            </p>
            <h1 className="font-headline text-[32px] leading-[38px] text-on-surface md:text-display-xl md:leading-[68px]">
              Portfolio
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Šest fotografskih disciplina spojenih prirodnim svetlom i smirenom kompozicijom. Odaberite fotografiju za
              pregled preko celog ekrana ili filtrirajte po kategoriji.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-gutter-lg pb-gutter-2xl md:px-page-margin">
        <div role="tablist" aria-label="Kategorije fotografije" className="-mx-gutter-lg flex w-[calc(100%+48px)] overflow-x-auto border-b border-outline px-gutter-lg md:mx-0 md:w-full md:flex-wrap md:overflow-visible md:px-0">
          {categories.map((category) => {
            const active = activeCategory === category.value
            return (
              <button
                key={category.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category.value)
                  setLightboxIndex(null)
                }}
                className={`shrink-0 border-b-2 pb-gutter-md pr-gutter-xl font-label text-label-lg uppercase tracking-widest transition-colors duration-200 md:pr-0 ${
                  active
                    ? 'border-primary text-on-surface'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      </section>

      <section id="gallery-grid" className="mx-auto max-w-[1360px] px-gutter-lg pb-section md:px-page-margin">
        <div className="grid grid-cols-1 items-start gap-x-gutter-xl gap-y-gutter-2xl md:grid-cols-12">
          {visiblePlates.map((plate) => (
            <article key={plate.title} className={plate.wrapper}>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => openLightbox(plate)}
                className="group flex w-full flex-col gap-gutter-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="w-full overflow-hidden border border-outline bg-surface-container">
                  <img
                    src={plate.image}
                    alt={plate.alt}
                    className={`editorial-image w-full object-cover ${plate.aspect} group-hover:scale-[1.02]`}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <h2 className="font-headline text-headline-sm text-on-surface">{plate.title}</h2>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">{plate.categoryLabel}</span>
                </div>
              </button>
              {plate.fullCollection && (
                <a
                  href="/portfolio/vila-aurelija"
                  className="mt-gutter-xs inline-block border-b border-outline font-label text-label-sm uppercase text-on-surface-variant transition-colors duration-200 hover:border-primary hover:text-on-surface"
                >
                  Otvori celu kolekciju
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {activePlate && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pregled fotografije"
          onKeyDown={handleLightboxKeyDown}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-scrim/95 p-gutter-lg md:p-gutter-2xl"
        >
          <div className="flex items-center justify-between">
            <p className="tabular-nums font-label text-label-sm uppercase text-on-primary">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(visiblePlates.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              aria-label="Zatvori pregled"
              onClick={closeLightbox}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-primary/30 text-on-primary transition-colors duration-200 hover:bg-on-primary/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="my-gutter-lg flex min-h-0 flex-1 items-center justify-between gap-gutter-lg">
            <button
              type="button"
              aria-label="Prethodna fotografija"
              onClick={showPrevious}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-on-primary/30 text-on-primary transition-colors duration-200 hover:bg-on-primary/10"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="flex max-h-full flex-1 items-center justify-center overflow-hidden">
              <img
                src={activePlate.image}
                alt={activePlate.alt}
                className="max-h-[72vh] max-w-full border border-on-primary/20 object-contain"
              />
            </div>
            <button
              type="button"
              aria-label="Sledeća fotografija"
              onClick={showNext}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-on-primary/30 text-on-primary transition-colors duration-200 hover:bg-on-primary/10"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col items-center justify-between gap-gutter-sm border-t border-on-primary/20 pt-gutter-md sm:flex-row">
            <h3 className="font-headline text-headline-md text-on-primary">{activePlate.title}</h3>
            <p className="font-label text-label-sm uppercase text-accent">{activePlate.categoryLabel}</p>
          </div>
        </div>
      )}
    </>
  )
}

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigation = [
  { label: 'Početna', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'O nama', href: '/o-nama' },
  { label: 'Cenovnik', href: '/#pricing' },
  { label: 'Kontakt', href: '/#contact' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-surface">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-gutter-lg px-gutter-lg md:px-page-margin">
        <NavLink
          to="/"
          end
          className="whitespace-nowrap font-headline text-headline-sm uppercase tracking-wider text-on-surface"
        >
          Foto Filistra
        </NavLink>

        <nav aria-label="Glavna navigacija" className="hidden items-center gap-gutter-xl md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              end={item.href === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `border-b pb-1 font-label text-label-lg uppercase transition-colors duration-200 ${
                  isActive
                    ? 'border-primary text-on-surface'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? 'Zatvori navigacioni meni' : 'Otvori navigacioni meni'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center border border-outline bg-transparent text-on-surface transition-colors duration-200 hover:bg-surface-container md:hidden"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${menuOpen ? 'block' : 'hidden'} border-t border-outline bg-surface px-gutter-lg py-gutter-lg md:hidden`}
      >
        <nav aria-label="Mobilna navigacija" className="flex flex-col gap-gutter-md">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              end={item.href === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `border-b border-outline py-gutter-xs font-label text-label-lg uppercase ${
                  isActive ? 'text-on-surface' : 'text-on-surface-variant'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

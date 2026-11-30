'use client'

import { useEffect, useState } from 'react'

const links = [
  { id: 'parcours', label: 'Parcours' },
  { id: 'projets', label: 'Projets' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'competences', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-ink-950/95' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime font-mono text-[13px] font-bold text-ink-950 transition-transform group-hover:rotate-[-6deg]">
            YE
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-ink-100 sm:block">Yassine El-Khadraoui</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] p-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`block rounded-full px-4 py-1.5 text-[13px] transition-colors ${
                  active === l.id ? 'bg-white/[0.08] text-ink-100' : 'text-ink-400 hover:text-ink-100'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-[13px] font-medium text-lime transition-colors hover:bg-lime hover:text-ink-950 md:flex"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
          Me contacter
        </a>

        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-ink-100 transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-px w-4 bg-ink-100 transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-px w-4 bg-ink-100 transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 px-5 pb-6 md:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block border-b border-white/[0.06] py-3 font-serif text-2xl text-ink-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Images, Lock } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { experiences, projects, type Project } from '@/lib/data'
import { CountUp, MaskText, Spotlight, Tilt } from './fx'
import { ProjectGallery } from './project-gallery'
import { ProjectPreview } from './project-preview'

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-300">
      {children}
    </span>
  )
}

export function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
      <span className="text-lime">{index}</span>
      <span className="h-px w-8 bg-ink-600" />
      {label}
    </div>
  )
}

/* ═════════════ EXPERIENCE — sticky title + scroll-filled timeline ═════════════ */
export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })

  return (
    <section id="parcours" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Eyebrow index="02" label="Parcours" />
            <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl">
              <MaskText>Trois</MaskText> <MaskText delay={0.06}>entreprises,</MaskText>{' '}
              <MaskText delay={0.12} className="italic text-ink-400">
                une obsession :
              </MaskText>{' '}
              <MaskText delay={0.18} className="italic text-lime">
                livrer.
              </MaskText>
            </h2>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-400">
              Du stage à l’agence : APIs Node.js, intégrations bancaires, apps React Native et sites Next.js / Laravel.
            </p>
          </div>
        </div>

        <ol ref={ref} className="relative space-y-6 md:col-span-8 md:pl-12">
          <div className="absolute bottom-0 left-[7px] top-0 hidden w-px bg-white/10 md:block" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-0 left-[7px] top-0 hidden w-px origin-top bg-gradient-to-b from-lime to-lime/20 md:block"
          />
          {experiences.map((xp, i) => (
            <motion.li
              key={xp.company}
              initial={{ opacity: 0, y: 60, rotateX: -12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-12% 0px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
              style={{ transformPerspective: 1200 }}
              className="relative"
            >
              <span
                className={`absolute -left-12 top-9 hidden h-[15px] w-[15px] rounded-full border-2 md:block ${
                  xp.current ? 'border-lime bg-lime shadow-[0_0_20px_4px_rgba(198,243,107,0.45)]' : 'border-ink-600 bg-ink-950'
                }`}
              />
              <Spotlight className="rounded-3xl border border-white/[0.07] bg-ink-900/60 p-7 sm:p-9">
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-ink-400">{xp.period}</span>
                  {xp.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" /> En poste
                    </span>
                  )}
                </div>
                <h3 className="relative mt-4 font-serif text-4xl tracking-tight sm:text-5xl">{xp.company}</h3>
                <div className="relative mt-1 text-ink-300">{xp.role}</div>
                <p className="relative mt-5 text-ink-400">{xp.summary}</p>
                <ul className="relative mt-6 space-y-2.5">
                  {xp.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] text-ink-300">
                      <span className="mt-2.5 h-1 w-3 shrink-0 bg-lime/70" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-7 flex flex-wrap gap-2">
                  {xp.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </Spotlight>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ═════════════ PROJECTS — pinned horizontal rail (desktop) ═════════════ */
function ProjectCard({ p, i, wide = false }: { p: Project; i: number; wide?: boolean }) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const hasGallery = Boolean(p.gallery?.length)
  const cardClass = 'group block w-full rounded-3xl border border-white/[0.08] bg-ink-900/80 p-4 text-left sm:p-5'
  const cardStyle = { transformStyle: 'preserve-3d' } as const
  const body = (
    <>
        <div style={{ transform: 'translateZ(40px)' }}>
          <ProjectPreview project={p} />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 px-1" style={{ transform: 'translateZ(25px)' }}>
          <div>
            <div className="font-mono text-[11px] text-lime">
              {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </div>
            <h3 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{p.name}</h3>
            <div className="mt-1 text-sm text-ink-400">
              {p.kind} {p.place && <>· {p.place}</>}
            </div>
          </div>
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink-950 ${hasGallery ? '' : 'group-hover:rotate-45'}`}
          >
            {hasGallery ? <Images className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          </span>
        </div>
        <p className="mt-4 px-1 text-[14px] leading-relaxed text-ink-400" style={{ transform: 'translateZ(15px)' }}>
          {p.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 px-1 pb-1">
          {p.features.map((f) => (
            <Chip key={f}>{f}</Chip>
          ))}
        </div>
    </>
  )

  return (
    <Tilt className={`rounded-3xl ${wide ? 'w-[min(36rem,44vw)] shrink-0' : ''}`} max={8}>
      {hasGallery ? (
        <button type="button" onClick={() => setGalleryOpen(true)} data-cursor="Voir" className={cardClass} style={cardStyle}>
          {body}
        </button>
      ) : (
        <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Visiter" className={cardClass} style={cardStyle}>
          {body}
        </a>
      )}
      {galleryOpen && <ProjectGallery project={p} onClose={() => setGalleryOpen(false)} />}
    </Tilt>
  )
}

function ProjectsIntro() {
  return (
    <div>
      <Eyebrow index="03" label="Projets web" />
      <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
        Des sites <span className="italic text-lime">en ligne</span>, pour de vrais commerces.
      </h2>
      <p className="mt-6 max-w-sm text-ink-400">
        Vitrines, e-boutiques et sites événementiels — conçus, développés et déployés sur Vercel pour des clients à Fès, Rabat et Casablanca.
      </p>
    </div>
  )
}

export function Projects() {
  const target = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])

  return (
    <section id="projets" className="relative border-t border-white/[0.06] bg-ink-900/30">
      {/* desktop: horizontal pinned rail */}
      <div ref={target} className="relative hidden lg:block" style={{ height: `calc(100vh + ${dist}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={track} style={{ x }} className="flex items-center gap-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-[8vw]">
            <div className="w-[30rem] shrink-0">
              <ProjectsIntro />
              <div className="mt-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
                Scroll <span className="h-px w-16 bg-ink-600" /> →
              </div>
            </div>
            {projects.map((p, i) => (
              <ProjectCard key={p.name} p={p} i={i} wide />
            ))}
          </motion.div>
          <RailProgress progress={scrollYProgress} />
        </div>
      </div>

      {/* mobile / tablet: stacked */}
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 lg:hidden">
        <ProjectsIntro />
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard p={p} i={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RailProgress({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="mx-auto mt-10 flex w-full max-w-6xl items-center gap-4 px-8 font-mono text-[11px] text-ink-400">
      <span>01</span>
      <div className="relative h-px flex-1 bg-white/10">
        <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-lime" />
      </div>
      <span>{String(projects.length).padStart(2, '0')}</span>
    </div>
  )
}

/* ═════════════ MOBILE — 3D phones fanning out on scroll ═════════════ */
function Phone({ tone, children }: { tone: string; children?: React.ReactNode }) {
  return (
    <div className="relative aspect-[9/19] w-full rounded-[2.2rem] border border-white/15 bg-ink-800 p-[7px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
      <div className="relative h-full overflow-hidden rounded-[1.8rem]" style={{ background: tone }}>
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-black" />
        <div className="space-y-3 p-4 pt-11 blur-[2.5px]">
          <div className="h-3 w-2/3 rounded bg-white/40" />
          <div className="h-[28%] min-h-16 rounded-2xl bg-white/20" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-white/15" />
            <div className="h-14 rounded-xl bg-white/25" />
          </div>
          {[0, 1, 2].map((k) => (
            <div key={k} className="flex items-center gap-2">
              <div className="h-7 w-7 shrink-0 rounded-full bg-white/25" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-white/30" />
                <div className="h-2 w-1/2 rounded bg-white/15" />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-3 bottom-3 flex justify-around rounded-2xl bg-black/30 py-3 blur-[1.5px]">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="h-3.5 w-3.5 rounded bg-white/40" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.12]" />
        {children}
      </div>
    </div>
  )
}

export function MobileApps() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const p = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true })

  const lx = useTransform(p, [0, 1], ['70%', '0%'])
  const lr = useTransform(p, [0, 1], [0, 28])
  const lz = useTransform(p, [0, 1], [-10, -8])
  const rx = useTransform(p, [0, 1], ['-70%', '0%'])
  const rr = useTransform(p, [0, 1], [0, -28])
  const rz = useTransform(p, [0, 1], [10, 8])
  const my = useTransform(p, [0, 1], [80, -20])
  const mrx = useTransform(p, [0, 1], [35, 0])

  // client apps under NDA: only counts and stack are public
  const tones = ['linear-gradient(160deg,#27523b,#0c1a13)', 'linear-gradient(160deg,#3a2f63,#110e1c)', 'linear-gradient(160deg,#5a3d1f,#1a120b)']
  const companies = [
    { company: 'Twins Groupe', count: 6, suffix: '+', period: '2023 — 2026', tags: ['React Native', 'API Node.js', 'Intégrations bancaires'] },
    { company: 'Altek Agency', count: 4, suffix: '', period: '2026 — aujourd’hui', tags: ['React Native', 'API Laravel', 'iOS & Android'] },
  ]
  const total = companies.reduce((n, c) => n + c.count, 0)

  return (
    <section id="mobile" className="relative overflow-hidden border-t border-white/[0.06] py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.06] blur-[130px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow index="04" label="Apps mobiles" />
          </div>
          <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
            <MaskText>En production,</MaskText>{' '}
            <MaskText delay={0.08} className="italic text-ink-400">
              sous NDA.
            </MaskText>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ink-400">
            Plus de {total} applications React Native pour iOS et Android : 6+ chez Twins Groupe et 4 chez Altek Agency. Projets
            clients confidentiels : pas de captures ni de code publics — mais j’en parle volontiers en entretien.
          </p>
        </div>

        <div ref={ref} className="mx-auto mt-20 grid max-w-4xl grid-cols-3 items-center gap-3 sm:gap-10" style={{ perspective: 1600 }}>
          <motion.div style={{ x: lx, rotateY: lr, rotateZ: lz, transformStyle: 'preserve-3d' }} className="z-0">
            <Phone tone={tones[0]} />
          </motion.div>
          <motion.div style={{ y: my, rotateX: mrx }} className="z-10">
            <Phone tone={tones[1]}>
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-ink-950/80 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-100 backdrop-blur sm:text-[10px]">
                  <Lock className="h-3 w-3 text-lime" /> Confidentiel
                </div>
              </div>
            </Phone>
          </motion.div>
          <motion.div style={{ x: rx, rotateY: rr, rotateZ: rz, transformStyle: 'preserve-3d' }} className="z-0">
            <Phone tone={tones[2]} />
          </motion.div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-3 sm:grid-cols-2">
          {companies.map((c, i) => (
            <motion.div
              key={c.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Spotlight className="h-full rounded-2xl border border-white/[0.07] bg-ink-900/60 p-6">
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="font-serif text-6xl leading-none text-ink-100">
                      <CountUp to={c.count} suffix={c.suffix} />
                    </div>
                    <div className="mt-2 text-sm text-ink-100">apps mobiles livrées</div>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">
                    <Lock className="h-3 w-3 text-lime" /> NDA
                  </span>
                </div>
                <div className="relative mt-5 text-ink-100">{c.company}</div>
                <div className="relative text-xs text-ink-400">{c.period}</div>
                <div className="relative mt-4 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═════════════ TAG SPHERE — CSS 3D rotating cloud ═════════════ */
export function TagSphere({ items, highlight = [] }: { items: string[]; highlight?: string[] }) {
  const box = useRef<HTMLDivElement>(null)
  const els = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const n = items.length
    const golden = Math.PI * (3 - Math.sqrt(5))
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r] as const
    })
    const base = { x: 0.0015, y: 0.0035 }
    const target = { ...base }
    const speed = { ...base }
    let ax = 0.4
    let ay = 0
    let raf = 0
    let running = false

    const frame = () => {
      speed.x += (target.x - speed.x) * 0.06
      speed.y += (target.y - speed.y) * 0.06
      ax += speed.x
      ay += speed.y
      const sx = Math.sin(ax), cx = Math.cos(ax), sy = Math.sin(ay), cy = Math.cos(ay)
      const R = el.offsetWidth * 0.4
      pts.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y1 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const node = els.current[i]
        if (!node) return
        const depth = (z2 + 1) / 2
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y1 * R}px, 0) scale(${0.6 + depth * 0.6})`
        node.style.opacity = String(0.15 + depth * 0.85)
        node.style.zIndex = String(Math.round(depth * 100))
      })
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(frame)
      }
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target.y = ((e.clientX - (r.left + r.width / 2)) / r.width) * 0.03
      target.x = -((e.clientY - (r.top + r.height / 2)) / r.height) * 0.03
    }
    const leave = () => Object.assign(target, base)

    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()))
    io.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      stop()
      io.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [items])

  return (
    <div ref={box} className="relative isolate mx-auto aspect-square w-full max-w-[520px] select-none" data-cursor="Drag">
      <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-[28%] rounded-full bg-lime/[0.07] blur-3xl" />
      {items.map((t, i) => (
        <span
          key={t}
          ref={(node) => {
            els.current[i] = node
          }}
          className={`absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[13px] will-change-transform ${
            highlight.includes(t) ? 'border border-lime/40 bg-lime/10 text-lime' : 'text-ink-300'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

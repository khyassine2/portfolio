'use client'

import dynamic from 'next/dynamic'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Component, useRef, type ReactNode } from 'react'
import { useIntroDone } from './intro'
import { Magnetic } from './fx'
import { experiences, profile } from '@/lib/data'

const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false })

const EASE = [0.16, 1, 0.3, 1] as const

/** If WebGL is unavailable or the context is lost, drop the 3D instead of crashing the page. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const lines: { text: string; cls?: string }[][] = [
  [{ text: 'Des' }, { text: 'apps' }, { text: 'web' }],
  [{ text: '&', cls: 'font-serif italic text-ink-400' }, { text: 'mobiles' }],
  [{ text: 'qui', cls: 'font-serif italic' }, { text: 'tournent', cls: 'font-serif italic text-lime' }],
  [{ text: 'en' }, { text: 'prod.', cls: 'text-outline' }],
]

export function Hero() {
  const ready = useIntroDone()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const current = experiences[0]

  let wordIndex = 0

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div style={{ y: sceneY, scale: sceneScale }} className="absolute inset-0">
        <SceneBoundary>
          <HeroScene />
        </SceneBoundary>
      </motion.div>

      {/* readability veils */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/10 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-8 sm:pb-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300"
        >
          <span className="flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-lime">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" /> Disponible
          </span>
          <span>{profile.role}</span>
          <span className="hidden text-ink-600 sm:inline">/</span>
          <span className="hidden sm:inline">{profile.city}</span>
        </motion.div>

        <h1 className="font-sans text-[min(15vw,13svh)] font-semibold leading-[0.86] tracking-[-0.055em] text-ink-100 sm:text-[min(11vw,13svh)] lg:text-[min(8.6vw,13.5svh)]">
          {lines.map((line, li) => (
            <span key={li} className="block">
              {line.map((w) => {
                const i = wordIndex++
                return (
                  <span key={w.text} className="mr-[0.18em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0">
                    <motion.span
                      className={`inline-block ${w.cls ?? ''}`}
                      initial={{ y: '115%', rotate: 6 }}
                      animate={ready ? { y: '0%', rotate: 0 } : {}}
                      transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.07 }}
                    >
                      {w.text}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          className="mt-10 grid items-end gap-8 border-t border-white/10 pt-6 md:grid-cols-12"
        >
          <p className="max-w-md text-pretty text-[15px] leading-relaxed text-ink-300 md:col-span-5">
            Je suis <span className="text-ink-100">Yassine El-Khadraoui</span>, développeur full-stack. Je conçois des
            APIs, des apps React Native et des sites Next.js / Laravel — actuellement chez{' '}
            <span className="text-lime">{current.company}</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-5">
            <Magnetic>
              <a
                href="#projets"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink-950"
              >
                Voir les projets
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/70 px-6 py-3.5 text-sm text-ink-100 transition-colors hover:bg-white/10"
              >
                Me contacter <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>

          <div className="hidden items-center justify-end gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400 md:col-span-2 md:flex">
            Scroll
            <span className="relative h-10 w-px overflow-hidden bg-white/15">
              <motion.span
                className="absolute inset-x-0 top-0 h-4 bg-lime"
                animate={{ y: [-16, 40] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

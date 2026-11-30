'use client'

import { AnimatePresence, animate, motion } from 'framer-motion'
import { useEffect, useState, useSyncExternalStore } from 'react'

/* ── tiny store so the hero waits for the preloader curtain ── */
let introDone = false
const subs = new Set<() => void>()
function markIntroDone() {
  introDone = true
  subs.forEach((fn) => fn())
}
export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      return () => subs.delete(cb)
    },
    () => introDone,
    () => false,
  )
}

const EASE = [0.76, 0, 0.24, 1] as const

export function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.style.overflow = 'hidden'
    const ctrl = animate(0, 100, {
      duration: reduce ? 0.2 : 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setDone(true)
        document.documentElement.style.overflow = ''
        markIntroDone()
      },
    })
    return () => {
      ctrl.stop()
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1, ease: EASE }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink-950 p-6 sm:p-10"
          style={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
            <span className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-lime font-bold text-ink-950">YE</span>
              Yassine El-Khadraoui
            </span>
            <span>Portfolio — {new Date().getFullYear()}</span>
          </div>

          <div>
            <div className="mb-6 flex items-end justify-between gap-6">
              <span className="max-w-xs font-serif text-2xl italic text-ink-400 sm:text-3xl">
                Chargement de l’expérience…
              </span>
              <span className="font-serif text-[28vw] leading-[0.8] tracking-tighter text-ink-100 sm:text-[16vw]">
                {count}
                <span className="text-lime">%</span>
              </span>
            </div>
            <div className="h-px w-full bg-white/10">
              <div className="h-px bg-lime" style={{ width: `${count}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

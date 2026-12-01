'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '@/lib/data'

/**
 * Full-screen screenshot viewer. Rendered in a portal: project cards sit inside
 * transformed parents (tilt, horizontal rail), which would break `position: fixed`.
 */
export function ProjectGallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const shots = project.gallery ?? []
  const [index, setIndex] = useState(0)
  const go = (delta: number) => setIndex((i) => (i + delta + shots.length) % shots.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % shots.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + shots.length) % shots.length)
    }
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, shots.length])

  if (!shots.length) return null
  const shot = shots[index]

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Captures d'écran — ${project.name}`}
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex flex-col bg-ink-950/95 backdrop-blur-md"
      onClick={onClose}
    >
      {/* header */}
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <div className="truncate font-serif text-2xl text-ink-100">{project.name}</div>
          <div className="font-mono text-[11px] text-ink-400">
            <span className="text-lime">{String(index + 1).padStart(2, '0')}</span> / {String(shots.length).padStart(2, '0')} · {shot.caption}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-ink-100 transition-colors hover:border-lime hover:bg-lime hover:text-ink-950"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.caption}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full rounded-xl border border-white/10 object-contain shadow-2xl shadow-black/60"
        />
        {shots.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Précédente"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-ink-100 transition-colors hover:border-lime hover:text-lime sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Suivante"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-ink-100 transition-colors hover:border-lime hover:text-lime sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* thumbnails */}
      <div className="flex gap-2 overflow-x-auto px-5 py-4 sm:justify-center sm:px-8" onClick={(e) => e.stopPropagation()}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={s.caption}
            aria-current={i === index}
            className={`h-14 w-24 shrink-0 overflow-hidden rounded-md border transition-all ${
              i === index ? 'border-lime opacity-100' : 'border-white/10 opacity-50 hover:opacity-90'
            }`}
          >
            <img src={s.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  )
}

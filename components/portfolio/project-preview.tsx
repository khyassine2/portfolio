import type { Project } from '@/lib/data'

const fontClass = { serif: 'font-serif', sans: 'font-sans font-semibold tracking-tight', mono: 'font-mono' }

/** A stylised, code-drawn "screenshot" of the site, tinted with the project's own palette. */
export function ProjectPreview({ project, large = false }: { project: Project; large?: boolean }) {
  const { bg, fg, accent, font } = project.theme
  // projects opening a screenshot gallery have no site to visit: show their name instead
  const host = project.gallery?.length ? project.name : project.url.replace('https://', '')

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-850 shadow-2xl shadow-black/40">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 text-center font-mono text-[11px] text-ink-400">
          {host}
        </div>
      </div>

      {/* page */}
      {project.image ? (
        <div className={`relative overflow-hidden ${large ? 'aspect-[16/10]' : 'aspect-[16/11]'}`}>
          <img
            src={project.image}
            alt={`Capture d'écran de ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
      <div
        className={`relative overflow-hidden transition-transform duration-700 group-hover:scale-[1.03] ${large ? 'aspect-[16/10]' : 'aspect-[16/11]'}`}
        style={{ background: bg, color: fg }}
      >
        <div
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
          style={{ background: accent }}
        />
        <div className="relative flex h-full flex-col p-5 sm:p-7">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] opacity-70">
            <span className={fontClass[font]} style={{ letterSpacing: font === 'serif' ? '0.08em' : undefined }}>
              {project.name}
            </span>
            <span className="hidden gap-4 sm:flex">
              <span>Accueil</span>
              <span>Services</span>
              <span>Contact</span>
            </span>
          </div>

          <div className="mt-auto">
            <div className="mb-2 text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
              {project.kind}
            </div>
            <div
              className={`${fontClass[font]} leading-[0.95] ${large ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'}`}
            >
              {project.name}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-full px-3 py-1.5 text-[10px] font-medium" style={{ background: accent, color: bg }}>
                Découvrir
              </span>
              <span className="rounded-full border px-3 py-1.5 text-[10px]" style={{ borderColor: `${fg}40` }}>
                Contact
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-8 rounded-md sm:h-12" style={{ background: `${fg}${i === 1 ? '1f' : '12'}` }} />
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  )
}

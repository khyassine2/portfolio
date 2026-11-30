import { ArrowUpRight, Github, Linkedin, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Nav } from '@/components/portfolio/nav'
import { Preloader } from '@/components/portfolio/intro'
import { Hero } from '@/components/portfolio/hero'
import { CountUp, Cursor, Magnetic, MaskText, ScrollProgress, ScrollText, SmoothScroll, Spotlight, VelocityRow } from '@/components/portfolio/fx'
import { Eyebrow, Experience, MobileApps, Projects, TagSphere } from '@/components/portfolio/sections'
import { profile, projects, skills, sphereItems, stackMarquee } from '@/lib/data'

export default function Page() {
  return (
    <div id="top" className="relative overflow-x-clip">
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <Nav />

      <main>
        <Hero />

        {/* ───────────── VELOCITY MARQUEE ───────────── */}
        <div className="relative z-10 -mt-px space-y-2 border-y border-white/[0.06] bg-ink-950 py-8">
          <VelocityRow baseVelocity={-1.6}>
            {stackMarquee.map((s) => (
              <span key={s} className="flex items-center gap-8 pr-8 font-sans text-5xl font-semibold tracking-tight text-ink-100 sm:text-7xl">
                {s}
                <span className="text-3xl text-lime sm:text-5xl">✦</span>
              </span>
            ))}
          </VelocityRow>
          <VelocityRow baseVelocity={1.6}>
            {['Full-Stack', 'Mobile', 'APIs', 'E-commerce', 'Vitrines', 'Back-office', 'Intégrations'].map((s) => (
              <span key={s} className="flex items-center gap-8 pr-8 font-serif text-5xl italic text-outline sm:text-7xl">
                {s}
                <span className="not-italic text-ink-600">/</span>
              </span>
            ))}
          </VelocityRow>
        </div>

        {/* ───────────── ABOUT ───────────── */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
          <Eyebrow index="01" label="À propos" />
          <ScrollText
            className="mt-10 text-balance font-sans text-[2rem] font-medium leading-[1.15] tracking-tight text-ink-100 sm:text-5xl lg:text-[3.6rem]"
            text="Développeur full-stack basé à Fès, je transforme des idées en *produits* qui tournent vraiment : des APIs solides, des apps *React Native* fluides et des sites *Next.js* rapides — du schéma de base de données jusqu’au dernier pixel."
          />

          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
            {[
              { n: 3, s: '+', l: 'années en entreprise' },
              { n: 3, s: '', l: 'entreprises' },
              { n: projects.length, s: '', l: 'sites en production' },
              { n: 2, s: '', l: 'plateformes mobiles — iOS & Android' },
            ].map((st) => (
              <Spotlight key={st.l} className="bg-ink-950 p-6 sm:p-8">
                <dt className="relative font-serif text-6xl leading-none text-ink-100 sm:text-7xl">
                  <CountUp to={st.n} suffix={st.s} />
                </dt>
                <dd className="relative mt-3 text-sm text-ink-400">{st.l}</dd>
              </Spotlight>
            ))}
          </dl>
        </section>

        <Experience />
        <Projects />
        <MobileApps />

        {/* ───────────── STACK ───────────── */}
        <section id="competences" className="relative border-t border-white/[0.06] bg-ink-900/30">
          <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <Eyebrow index="05" label="Stack" />
                <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
                  <MaskText>Du back-end</MaskText> <MaskText delay={0.06}>à l’écran,</MaskText>{' '}
                  <MaskText delay={0.12} className="italic text-lime">
                    la même main.
                  </MaskText>
                </h2>
                <p className="mt-6 max-w-md text-ink-400">
                  Je passe d’un contrôleur Laravel à un écran React Native dans la même journée. Survole la sphère pour la faire tourner.
                </p>
              </div>
              <TagSphere items={sphereItems} highlight={['React Native', 'Laravel', 'Next.js', 'React', 'Node.js', 'PHP']} />
            </div>

            <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-5">
              {skills.map((s, i) => (
                <Spotlight key={s.group} className="bg-ink-950 p-6">
                  <div className="relative font-mono text-[11px] text-lime">0{i + 1}</div>
                  <h3 className="relative mt-3 font-serif text-2xl">{s.group}</h3>
                  <ul className="relative mt-5 space-y-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="text-sm text-ink-400">
                        {it}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              ))}
            </div>

            <div className="mt-20 grid gap-12 md:grid-cols-3">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Formation</h3>
                <div className="mt-6 space-y-6">
                  <div>
                    <div className="text-ink-100">Technicien Spécialisé — Développement Digital, option Web Full-Stack</div>
                    <div className="mt-1 text-sm text-ink-400">ISTA Route Imouzzer, Fès · 2021 — 2023</div>
                  </div>
                  <div>
                    <div className="text-ink-100">Baccalauréat Sciences de la Vie et de la Terre</div>
                    <div className="mt-1 text-sm text-ink-400">Lycée Collégial Nassim · 2021</div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Certifications</h3>
                <div className="mt-6 space-y-6">
                  <div>
                    <div className="text-ink-100">PCAP — Programming Essentials in Python</div>
                    <div className="mt-1 text-sm text-ink-400">Nov. 2022</div>
                  </div>
                  <div>
                    <div className="text-ink-100">Microsoft Excel Office 2016</div>
                    <div className="mt-1 text-sm text-ink-400">Juin 2022</div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Langues</h3>
                <ul className="mt-6 space-y-4">
                  {(
                    [
                      ['Arabe', 'Langue maternelle', 5],
                      ['Français', 'Courant', 4],
                      ['Anglais', 'Technique', 3],
                    ] as const
                  ).map(([l, lvl, n]) => (
                    <li key={l} className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-ink-100">{l}</div>
                        <div className="text-sm text-ink-400">{lvl}</div>
                      </div>
                      <div className="flex gap-1">
                        {[0, 1, 2, 3, 4].map((k) => (
                          <span key={k} className={`h-1.5 w-5 rounded-full ${k < n ? 'bg-lime' : 'bg-white/10'}`} />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── CONTACT ───────────── */}
        <section id="contact" className="relative overflow-hidden border-t border-white/[0.06]">
          <div className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-[conic-gradient(from_0deg,#c6f36b33,#8b5cf633,transparent,#c6f36b33)] blur-[100px]" />
          <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
            <Eyebrow index="06" label="Contact" />
            <h2 className="mt-8 font-sans text-[17vw] font-semibold leading-[0.85] tracking-[-0.06em] sm:text-[12vw] lg:text-[10rem]">
              <span className="block">
                {'Un projet ?'.split('').map((c, i) => (
                  <span key={i} className="inline-block transition-all duration-300 hover:-translate-y-3 hover:text-lime">
                    {c === ' ' ? ' ' : c}
                  </span>
                ))}
              </span>
              <span className="block font-serif font-normal italic tracking-tight text-lime">
                {'Parlons-en.'.split('').map((c, i) => (
                  <span key={i} className="inline-block transition-all duration-300 hover:-translate-y-3 hover:text-ink-100">
                    {c}
                  </span>
                ))}
              </span>
            </h2>

            <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Magnetic strength={0.45}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group grid h-44 w-44 place-items-center rounded-full bg-lime text-center text-ink-950 transition-transform duration-500 hover:scale-105 sm:h-52 sm:w-52"
                  >
                    <span>
                      <span className="block text-sm font-medium">Écrire un email</span>
                      <ArrowUpRight className="mx-auto mt-2 h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </a>
                </Magnetic>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate border-b border-white/15 pb-3 text-lg text-ink-100 transition-colors hover:border-lime hover:text-lime sm:col-span-2 sm:text-2xl"
                >
                  {profile.email}
                </a>
                {[
                  { icon: MessageCircle, label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
                  { icon: Phone, label: 'Téléphone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
                  { icon: Linkedin, label: 'LinkedIn', value: 'yassine-el-khadraoui', href: profile.linkedin },
                  { icon: Github, label: 'GitHub', value: 'khyassine2', href: profile.github },
                ].map(({ icon: Icon, label, value, href }) => (
                  <Spotlight key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-between p-5"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-ink-400 transition-colors group-hover:text-lime" />
                        <div>
                          <div className="text-xs text-ink-400">{label}</div>
                          <div className="text-sm text-ink-100">{value}</div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-ink-600 transition-all group-hover:rotate-45 group-hover:text-lime" />
                    </a>
                  </Spotlight>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pt-8 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {profile.city} · Disponible pour de nouveaux projets
          </span>
        </div>
        <div
          aria-hidden
          className="text-outline -mb-[0.22em] mt-6 select-none whitespace-nowrap text-center font-sans text-[15.5vw] font-semibold leading-none tracking-[-0.06em]"
        >
          KHADRAOUI
        </div>
      </footer>
    </div>
  )
}

import { useState, useEffect, useCallback, Fragment } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  X, ChevronRight, Sparkles,
  ArrowRight, Code2, Braces, Terminal,
} from 'lucide-react'
import { projects, type Project } from '@/data/projects'

/* ═══════════════════════════════════════════════════════════
   Animation Helpers
   ═══════════════════════════════════════════════════════════ */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const, delay },
  },
})

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

/* ═══════════════════════════════════════════════════════════
   Floating Code Decorations
   ═══════════════════════════════════════════════════════════ */
const codeSnippets = [
  { text: 'async def swarm():', top: '8%', left: '2%', rotate: -6 },
  { text: 'model.predict(x)', top: '22%', right: '3%', rotate: 4 },
  { text: 'import torch', bottom: '30%', left: '4%', rotate: 3 },
  { text: '{ agents: 5 }', bottom: '12%', right: '5%', rotate: -4 },
  { text: '<Agent id={1} />', top: '55%', left: '1%', rotate: 5 },
]

function FloatingCode() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {codeSnippets.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.07 }}
          transition={{ delay: 1 + i * 0.3, duration: 1.5 }}
          className="absolute font-mono text-xs md:text-sm text-electric whitespace-nowrap floating"
          style={{
            top: s.top, left: s.left, right: s.right, bottom: s.bottom,
            transform: `rotate(${s.rotate}deg)`,
            animationDelay: `${i * 1.2}s`,
          }}
        >
          {s.text}
        </motion.div>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Tech Tag Pill
   ═══════════════════════════════════════════════════════════ */
function TechTag({ tag, accent }: { tag: string; accent: string }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium tracking-wide border
                  ${accent} transition-all duration-200`}
    >
      {tag}
    </span>
  )
}

/* ═══════════════════════════════════════════════════════════
   Featured Card — ElderAI Swarm (full-width)
   ═══════════════════════════════════════════════════════════ */
function FeaturedCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp()}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={`group relative rounded-2xl border border-white/[0.06] bg-space-50/60 backdrop-blur-sm
                  transition-all duration-500 overflow-hidden cursor-pointer
                  ${project.glowClass}`}
      onClick={onOpen}
    >
      {/* top gradient line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-electric via-cyan to-violet" />

      <div className="p-6 md:p-10">
        {/* badge row */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${project.accentClass}`}>
            {project.badge}
          </span>
          {project.statusBadge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-400/30 text-green-400 bg-green-400/5">
              {project.statusBadge}
            </span>
          )}
        </div>

        {/* title + subtitle */}
        <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-electric transition-colors">
          {project.title}
        </h3>
        <p className="text-lg text-ghost/80 font-medium mb-4">{project.subtitle}</p>

        <p className="text-ghost/70 text-base leading-relaxed max-w-3xl mb-6">{project.description}</p>

        {/* stats bar */}
        {project.stats && (
          <div className="flex flex-wrap gap-3 mb-8">
            {project.stats.split(' | ').map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold tracking-wide
                           border border-electric/20 bg-electric/5 text-electric"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {/* agent mini-cards */}
        {project.agents && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {project.agents.map((a) => (
              <div
                key={a.name}
                className="rounded-xl border border-white/[0.06] bg-space-100/50 p-4
                           hover:border-electric/25 hover:bg-electric/5
                           transition-all duration-300 group/agent"
              >
                <div className="text-2xl mb-2">{a.emoji}</div>
                <h4 className="font-heading text-sm font-semibold text-white mb-1 group-hover/agent:text-electric transition-colors">
                  {a.name}
                </h4>
                <p className="text-[11px] text-ghost/70 leading-snug">{a.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* tech + CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <TechTag key={t} tag={t} accent={project.accentClass} />
            ))}
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-electric hover:text-cyan transition-colors shrink-0">
            View Details <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Standard Card — CivicEase / SevaSaathi / Poetry AI
   ═══════════════════════════════════════════════════════════ */
function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: () => void
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp(index * 0.1)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={`group relative flex flex-col rounded-2xl border border-white/[0.06]
                  bg-space-50/60 backdrop-blur-sm overflow-hidden cursor-pointer
                  transition-all duration-500 h-full ${project.glowClass}`}
      onClick={onOpen}
    >
      {/* top accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, ${project.glowColor}, transparent)`,
        }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* badge */}
        <span className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${project.accentClass}`}>
          {project.badge}
        </span>

        <h3 className="font-heading text-xl font-bold text-white mb-1 group-hover:text-electric transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-ghost/70 font-medium mb-3">{project.subtitle}</p>
        <p className="text-ghost/60 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        {/* features row (CivicEase) */}
        {project.features && (
          <div className="flex flex-wrap gap-2 mb-5">
            {project.features.split(' | ').map((f) => (
              <span key={f} className="px-2.5 py-1 rounded-lg text-[11px] font-mono border border-white/[0.06] bg-space-100/50 text-ghost/80">
                {f}
              </span>
            ))}
          </div>
        )}

        {/* 3-step flow (Poetry AI) */}
        {project.poemSteps && (
          <div className="space-y-2 mb-5">
            {project.poemSteps.map((s, i) => (
              <Fragment key={i}>
                <div className="flex items-start gap-3 p-2.5 rounded-lg bg-space-100/40 border border-white/[0.04]">
                  <span className="text-lg shrink-0 mt-0.5">{s.emoji}</span>
                  <div>
                    <span className="text-[10px] font-mono text-violet/70 uppercase tracking-widest">{s.step}</span>
                    <p className="text-xs text-ghost/80 leading-snug mt-0.5">{s.desc}</p>
                  </div>
                </div>
                {i < project.poemSteps!.length - 1 && (
                  <div className="flex justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-violet/30 rotate-90" />
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        )}

        {/* poem theme pills (Poetry AI) */}
        {project.poemThemes && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.poemThemes.map((t) => (
              <span key={t.label} className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${t.color} bg-space-100/40`}>
                {t.emoji} {t.label}
              </span>
            ))}
          </div>
        )}

        {/* tech + CTA */}
        <div className="mt-auto pt-4 border-t border-white/[0.04]">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tech.map((t) => (
              <TechTag key={t} tag={t} accent={project.accentClass} />
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-electric hover:text-cyan transition-colors">
            View Details <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Full-screen Project Modal
   ═══════════════════════════════════════════════════════════ */
function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  // lock body scroll
  useEffect(() => {
    if (project) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [project])

  // ESC to close
  const handleKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() },
    [onClose],
  )
  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto py-10 px-4"
          onClick={onClose}
        >
          {/* backdrop */}
          <div className="fixed inset-0 bg-space/80 backdrop-blur-md" />

          {/* modal body */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="relative z-10 w-full max-w-4xl rounded-2xl border border-white/[0.08] bg-space-50/95 backdrop-blur-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* top accent */}
            <div
              className="h-[3px] w-full"
              style={{ background: `linear-gradient(90deg, ${project.glowColor}, transparent 80%)` }}
            />

            {/* close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg border border-white/10 text-ghost hover:text-white hover:border-white/20 transition-colors z-20"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12 space-y-8">
              {/* header */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${project.accentClass}`}>
                    {project.badge}
                  </span>
                  {project.statusBadge && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-400/30 text-green-400 bg-green-400/5">
                      {project.statusBadge}
                    </span>
                  )}
                </div>
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-2">{project.title}</h2>
                <p className="text-lg text-ghost/80 font-medium">{project.subtitle}</p>
              </div>

              {/* description */}
              <p className="text-ghost/80 text-base md:text-lg leading-relaxed">{project.description}</p>

              {/* stats */}
              {project.stats && (
                <div className="flex flex-wrap gap-3">
                  {project.stats.split(' | ').map((s) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-lg text-sm font-mono font-semibold border border-electric/20 bg-electric/5 text-electric"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {/* agents grid */}
              {project.agents && (
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-electric" /> The 5 AI Agents
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {project.agents.map((a) => (
                      <div
                        key={a.name}
                        className="rounded-xl border border-white/[0.06] bg-space-100/50 p-5 hover:border-electric/25 transition-colors"
                      >
                        <div className="text-3xl mb-3">{a.emoji}</div>
                        <h4 className="font-heading text-sm font-semibold text-white mb-1.5">{a.name}</h4>
                        <p className="text-xs text-ghost/70 leading-relaxed">{a.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* features (CivicEase) */}
              {project.features && (
                <div className="flex flex-wrap gap-3">
                  {project.features.split(' | ').map((f) => (
                    <span key={f} className="px-4 py-2 rounded-lg text-sm font-mono border border-white/[0.08] bg-space-100/50 text-ghost">
                      {f}
                    </span>
                  ))}
                </div>
              )}

              {/* poem flow (Poetry AI) */}
              {project.poemSteps && (
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-violet" /> How It Works
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.poemSteps.map((s, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.15 }}
                        className="rounded-xl border border-violet/10 bg-space-100/40 p-5 text-center"
                      >
                        <span className="text-3xl block mb-2">{s.emoji}</span>
                        <span className="text-[10px] font-mono text-violet/60 uppercase tracking-widest">{s.step}</span>
                        <h4 className="font-heading text-sm font-bold text-white mt-1 mb-2">{s.title}</h4>
                        <p className="text-xs text-ghost/70 leading-relaxed">{s.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* poem themes */}
              {project.poemThemes && (
                <div>
                  <h3 className="font-heading text-sm font-semibold text-white mb-3">7 Emotional Themes</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.poemThemes.map((t) => (
                      <span key={t.label} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${t.color} bg-space-100/40`}>
                        {t.emoji} {t.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* poem demo */}
              {project.poemDemo && (
                <div className="rounded-xl border border-violet/15 bg-space-200/30 p-6">
                  <h3 className="font-heading text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-violet" /> Live Demo Preview
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-ghost/70">
                      <span className="text-violet/80 font-semibold">Input:</span> {project.poemDemo.input}
                    </p>
                    <p className="text-ghost/70">
                      <span className="text-violet/80 font-semibold">Theme:</span> {project.poemDemo.theme}
                    </p>
                    <div className="mt-3 pl-4 border-l-2 border-violet/30 italic text-ghost/90 leading-relaxed">
                      "{project.poemDemo.poem}"
                    </div>
                  </div>
                </div>
              )}

              {/* unique angle */}
              {project.uniqueAngle && (
                <div className="rounded-xl border border-violet/20 bg-violet/5 px-6 py-4">
                  <p className="text-sm text-violet/90 leading-relaxed font-medium">
                    💡 {project.uniqueAngle}
                  </p>
                </div>
              )}

              {/* tech tags */}
              <div>
                <h3 className="font-heading text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Braces className="w-4 h-4 text-electric" /> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechTag key={t} tag={t} accent={project.accentClass} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS SECTION
   ═══════════════════════════════════════════════════════════ */
export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const { ref: headingRef, inView: headingInView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const featured = projects.find((p) => p.featured)!
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      {/* floating code decorations */}
      <FloatingCode />

      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-electric/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-violet/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          variants={stagger}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <motion.p variants={fadeUp()} className="text-electric font-mono text-sm tracking-widest uppercase mb-2">
            what I've built
          </motion.p>
          <motion.h2 variants={fadeUp(0.05)} className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p variants={fadeUp(0.1)} className="section-subheading mt-3">
            Production-grade AI systems built to solve real-world problems — not toy demos.
          </motion.p>
        </motion.div>

        {/* ── Featured project (full-width) ── */}
        <div className="mb-8">
          <FeaturedCard project={featured} onOpen={() => setActiveProject(featured)} />
        </div>

        {/* ── Remaining 3 projects grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              onOpen={() => setActiveProject(p)}
            />
          ))}
        </div>
      </div>

      {/* ── Modal ── */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}

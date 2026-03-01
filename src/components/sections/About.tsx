import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Terminal, User, MapPin, GraduationCap, Crosshair, Flame } from 'lucide-react'

/* ─── terminal lines to type out ─────────────────────── */
const terminalLines: { prompt: boolean; text: string }[] = [
  { prompt: true,  text: 'whoami' },
  { prompt: false, text: 'Pitta Sri Charan' },
  { prompt: true,  text: 'location' },
  { prompt: false, text: 'Rajkot, Gujarat 🇮🇳' },
  { prompt: true,  text: 'status' },
  { prompt: false, text: '2nd Year B.Tech AI/ML @ Marwadi University' },
  { prompt: true,  text: 'mission' },
  { prompt: false, text: 'Building AI for social good' },
  { prompt: true,  text: 'current' },
  { prompt: false, text: 'Leading ElderAI Swarm team post-IIT Madras win' },
]

/* ─── skill pills ─────────────────────────────────────── */
const skills = [
  'Python', 'React', 'TensorFlow', 'PyTorch',
  'Multi-Agent AI', 'NLP', 'Computer Vision',
  'Firebase', 'Node.js',
]

/* ─── bio paragraphs ──────────────────────────────────── */
const bio = [
  "I'm a 2nd-year AI/ML engineering student who builds production-ready AI systems, not just projects. My grandmother's healthcare needs sparked ElderAI Swarm — a 5-agent autonomous care platform.",
  'I won the startup competition at IIT Madras i-Summit 2026, secured incubation, and joined the StartupVisors Virtual Incubation Program as founder leading a 3-member team.',
  "My mission is to use AI for real social impact — making healthcare, government services, and daily life better for India's underserved populations.",
]

/* ─── animation helpers ───────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const, delay },
  },
})

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

/* ─── Terminal Typing Component ───────────────────────── */
function TerminalTyper({ start }: { start: boolean }) {
  // Each visible char is tracked as { lineIdx, charIdx }
  const [cursor, setCursor] = useState({ line: 0, char: 0 })
  const [done, setDone] = useState(false)

  const tick = useCallback(() => {
    setCursor((prev) => {
      const currentLine = terminalLines[prev.line]
      if (!currentLine) {
        setDone(true)
        return prev
      }
      if (prev.char < currentLine.text.length) {
        return { line: prev.line, char: prev.char + 1 }
      }
      // move to next line
      if (prev.line + 1 < terminalLines.length) {
        return { line: prev.line + 1, char: 0 }
      }
      setDone(true)
      return prev
    })
  }, [])

  useEffect(() => {
    if (!start) return
    const id = setInterval(tick, 65)
    return () => clearInterval(id)
  }, [start, tick])

  // icons per prompt command
  const icons: Record<string, JSX.Element> = {
    whoami:   <User className="w-3.5 h-3.5 text-cyan inline mr-1" />,
    location: <MapPin className="w-3.5 h-3.5 text-cyan inline mr-1" />,
    status:   <GraduationCap className="w-3.5 h-3.5 text-cyan inline mr-1" />,
    mission:  <Crosshair className="w-3.5 h-3.5 text-cyan inline mr-1" />,
    current:  <Flame className="w-3.5 h-3.5 text-cyan inline mr-1" />,
  }

  return (
    <div className="font-mono text-[13px] leading-relaxed space-y-1 select-text">
      {terminalLines.map((line, li) => {
        if (li > cursor.line) return null
        const visibleLen = li < cursor.line ? line.text.length : cursor.char
        const text = line.text.slice(0, visibleLen)
        const showCursor = !done && li === cursor.line

        if (line.prompt) {
          return (
            <div key={li} className="flex items-center gap-1">
              <span className="text-electric">❯</span>
              <span className="text-green-400">{text}</span>
              {showCursor && <span className="animate-blink-caret border-r-2 border-green-400 h-4 ml-px" />}
            </div>
          )
        }

        return (
          <div key={li} className="pl-4 text-ghost/90 flex items-center">
            {icons[terminalLines[li - 1]?.text] ?? null}
            <span>{text}</span>
            {showCursor && <span className="animate-blink-caret border-r-2 border-green-400 h-4 ml-px" />}
          </div>
        )
      })}

      {done && (
        <div className="flex items-center gap-1 pt-1">
          <span className="text-electric">❯</span>
          <span className="animate-blink-caret border-r-2 border-green-400 h-4" />
        </div>
      )}
    </div>
  )
}

/* ─── ABOUT SECTION ───────────────────────────────────── */
export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })
  const { ref: skillsRef, inView: skillsInView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section
      id="about"
      className="relative section-padding overflow-hidden"
      ref={ref}
    >
      {/* ── subtle animated gradient bg ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-electric/[0.03] rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet/[0.04] rounded-full blur-[120px]" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── Split layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ─── LEFT: Terminal ─── */}
          <motion.div
            variants={fadeUp()}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="rounded-xl overflow-hidden border border-white/[0.06] shadow-2xl shadow-electric/5 glow-pulse">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-space-200/60 border-b border-white/[0.06]">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-1.5 ml-3 text-ghost/60 text-xs">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>sri-charan — zsh</span>
                </div>
              </div>

              {/* Terminal body */}
              <div className="bg-[#0a0a0f] px-5 py-5 min-h-[280px]">
                <TerminalTyper start={inView} />
              </div>
            </div>
          </motion.div>

          {/* ─── RIGHT: Bio ─── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            {/* Heading */}
            <motion.div variants={fadeUp()}>
              <p className="text-electric font-mono text-sm tracking-widest uppercase mb-2">
                get to know me
              </p>
              <h2 className="section-heading">
                About <span className="gradient-text">Me</span>
              </h2>
            </motion.div>

            {/* Paragraphs */}
            {bio.map((text, i) => (
              <motion.p
                key={i}
                variants={fadeUp(0.1 * i)}
                className="text-ghost/90 text-base md:text-lg leading-relaxed"
              >
                {text}
              </motion.p>
            ))}

            {/* ── Skill pills ── */}
            <motion.div
              ref={skillsRef}
              variants={fadeUp(0.35)}
              className="pt-2"
            >
              <p className="text-xs font-mono text-electric/70 uppercase tracking-widest mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={skillsInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.35, delay: 0.04 * i, ease: 'easeOut' }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide
                               border border-white/[0.06] bg-space-100/50
                               text-ghost/80 hover:text-electric hover:border-electric/30
                               hover:bg-electric/5 hover:shadow-glow-blue/20
                               transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Download, FolderOpen, Trophy, Rocket, Server, Award } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import NeuralNetworkCanvas from '@/components/3d/NeuralNetwork'
import { useCountUp } from '@/hooks/useCountUp'

/* ─── data ────────────────────────────────────────────── */
const roles = [
  'AI/ML Engineer',
  'Multi-Agent Systems Builder',
  'Startup Founder — ElderAI Swarm',
  'Hackathon Champion',
]

const stats: {
  icon: typeof Trophy
  value: number
  suffix: string
  prefix?: string
  label: string
}[] = [
  { icon: Rocket,  value: 5,  suffix: '',    label: 'AI Agents Built' },
  { icon: Server,  value: 4,  suffix: '',    label: 'Platforms Deployed' },
  { icon: Award,   value: 10, suffix: '+',   label: 'Hackathons Participated' },
  { icon: Trophy,  value: 1,  suffix: '',    label: 'IIT Madras Winner 🏆' },
]

/* ─── animation helpers ───────────────────────────────── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const, delay },
  },
})

/* ─── Role Switcher ───────────────────────────────────── */
function RoleSwitcher() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="inline-block h-[1.4em] relative overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="inline-block gradient-text whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ─── Stat Card with count-up ─────────────────────────── */
function StatCard({
  icon: Icon,
  value,
  suffix,
  prefix = '',
  label,
  inView,
}: (typeof stats)[number] & { inView: boolean }) {
  const counter = useCountUp(value, 1800)

  useEffect(() => {
    if (inView) counter.trigger()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      variants={fadeUp()}
      className="group relative flex-1 min-w-[160px] rounded-xl p-[1px] bg-gradient-to-br from-electric/30 via-cyan/20 to-violet/30 hover:from-electric/60 hover:via-cyan/40 hover:to-violet/60 transition-all duration-500"
    >
      <div className="rounded-xl bg-space-50/80 backdrop-blur-md px-5 py-5 text-center h-full flex flex-col items-center gap-2 group-hover:bg-space-100 transition-colors duration-300">
        <Icon className="w-5 h-5 text-electric group-hover:text-cyan transition-colors" />
        <p className="text-2xl md:text-3xl font-heading font-bold text-white">
          {prefix}{counter.value}{suffix}
        </p>
        <p className="text-xs text-ghost font-medium tracking-wide">{label}</p>
      </div>
    </motion.div>
  )
}

/* ─── Scroll Indicator ────────────────────────────────── */
function ScrollIndicator() {
  return (
    <motion.a
      href="#about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2, duration: 1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
    >
      <span className="text-ghost text-xs font-mono tracking-widest uppercase">Scroll</span>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="w-5 h-5 text-electric" />
      </motion.div>
    </motion.a>
  )
}

/* ─── HERO ────────────────────────────────────────────── */
export default function Hero() {
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── 3D Background ── */}
      <Suspense fallback={null}>
        <NeuralNetworkCanvas />
      </Suspense>

      {/* ── Radial hero glow ── */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none z-[1]" />

      {/* ── Main content ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <motion.div variants={fadeUp()} className="mb-6 inline-block">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-electric/30 bg-electric/5 text-electric glow-pulse">
            <Trophy className="w-3.5 h-3.5" />
            IIT Madras i-Summit 2026 Winner
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp(0.1)}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
        >
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: '2px #000000',
            }}
          >
            PITTA&nbsp;
          </span>
          <span className="relative">
            <span className="gradient-text">SRI&nbsp;CHARAN</span>
            {/* underline accent */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
              className="absolute -bottom-2 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-electric via-cyan to-violet rounded-full"
            />
          </span>
        </motion.h1>

        {/* Role switcher */}
        <motion.h2
          variants={fadeUp(0.2)}
          className="mt-6 text-xl sm:text-2xl md:text-3xl font-heading font-medium text-ghost"
        >
          <RoleSwitcher />
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={fadeUp(0.35)}
          className="mt-5 text-base md:text-lg text-ghost/80 max-w-xl mx-auto leading-relaxed"
        >
          Building AI that cares for{' '}
          <span className="text-cyan font-semibold">140 million</span> elderly Indians.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp(0.5)}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-heading font-semibold text-sm tracking-wider uppercase overflow-hidden transition-all duration-300 bg-gradient-to-r from-electric to-cyan text-space hover:shadow-glow-lg hover:scale-[1.03]"
          >
            <FolderOpen className="w-4 h-4" />
            View My Work
            {/* shine sweep */}
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </a>

          <a
            href="/resume.pdf"
            download="Pitta_Sri_Charan_Resume.pdf"
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-heading font-semibold text-sm tracking-wider uppercase border border-violet/40 text-violet hover:bg-violet/10 hover:border-violet hover:shadow-glow-violet transition-all duration-300 hover:scale-[1.03]"
          >
            <Download className="w-4 h-4" />
            Download Resume
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-violet/10 to-transparent" />
          </a>
        </motion.div>
      </motion.div>

      {/* ── Stats Row ── */}
      <motion.div
        ref={statsRef}
        variants={stagger}
        initial="hidden"
        animate={statsInView ? 'visible' : 'hidden'}
        className="relative z-10 mt-16 md:mt-20 px-6 w-full max-w-4xl mx-auto"
      >
        <div className="flex flex-wrap justify-center gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} inView={statsInView} />
          ))}
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <ScrollIndicator />

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-space to-transparent z-[2] pointer-events-none" />
    </section>
  )
}

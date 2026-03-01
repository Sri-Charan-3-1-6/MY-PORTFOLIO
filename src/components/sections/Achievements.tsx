import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Trophy } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */
interface TimelineItem {
  year: string
  emoji: string
  title: string
  description: string
  color: string
}

const timeline: TimelineItem[] = [
  {
    year: '2026',
    emoji: '🏆',
    title: 'Won IIT Madras i-Summit 2026 Startup Competition',
    description:
      'ElderAI Swarm — a multi-agent AI platform for elderly care — won among 50+ national startups at IIT Madras.',
    color: '#F59E0B',
  },
  {
    year: '2026',
    emoji: '🚀',
    title: 'Accepted into StartupVisors Virtual Incubation Program',
    description:
      'Selected for incubation, gaining mentorship, investor access, and go-to-market strategy support.',
    color: '#8B5CF6',
  },
  {
    year: '2025',
    emoji: '🏅',
    title: 'Became Finalist at i-Summit 2025, IIT Kharagpur',
    description:
      'Selected as a finalist at the prestigious i-Summit 2025 held at IIT Kharagpur, competing among top innovators nationwide.',
    color: '#3B82F6',
  },
  {
    year: '2025–26',
    emoji: '🌍',
    title: 'Deployed CivicEase for Google Startup School',
    description:
      'Built a prompt-to-prototype civic AI tool as part of the Google Startup School cohort, shipping to real users.',
    color: '#10B981',
  },
  {
    year: '2025',
    emoji: '🤖',
    title: 'Built SevaSaathi for AI for Bharat Hackathon',
    description:
      'Developed an AI-driven social welfare assistant that helps citizens discover and apply for government schemes.',
    color: '#06B6D4',
  },
  {
    year: '2024',
    emoji: '🎓',
    title: 'Completed 3-Month ML Internship @ SmartED',
    description:
      'Hands-on internship building ML models for ed-tech, covering CNN architectures, data pipelines, and deployment.',
    color: '#EC4899',
  },
  {
    year: '2026',
    emoji: '📜',
    title: 'Google Gemini University Student Program Certified',
    description:
      'Earned certification through Google\'s Gemini program, mastering prompt engineering and multimodal AI development.',
    color: '#3B82F6',
  },
  {
    year: '2024',
    emoji: '🏫',
    title: 'Started B.Tech AI/ML at Marwadi University',
    description:
      'Began the journey into Artificial Intelligence and Machine Learning with a 4-year engineering degree.',
    color: '#8B5CF6',
  },
]

/* ═══════════════════════════════════════════════════════════
   TIMELINE CARD
   ═══════════════════════════════════════════════════════════ */
function TimelineCard({
  item,
  index,
}: {
  item: TimelineItem
  index: number
}) {
  const isLeft = index % 2 === 0
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-[1fr_60px_1fr] md:grid-cols-[1fr_80px_1fr] items-start"
    >
      {/* LEFT SIDE — card or empty */}
      <div className={isLeft ? 'pr-4 md:pr-8' : ''}>
        {isLeft && (
          <motion.div
            className="ml-auto max-w-md"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            <CardContent item={item} align="right" />
          </motion.div>
        )}
      </div>

      {/* CENTER — dot on the timeline */}
      <div className="flex justify-center relative">
        <motion.div
          className="relative z-10"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.08 }}
        >
          {/* Outer pulse ring */}
          <span
            className="absolute -inset-2 rounded-full animate-ping"
            style={{ background: `${item.color}20` }}
          />
          {/* Glow */}
          <span
            className="absolute -inset-3 rounded-full blur-md"
            style={{ background: `${item.color}30` }}
          />
          {/* Dot */}
          <span
            className="relative block w-4 h-4 rounded-full border-2"
            style={{
              background: item.color,
              borderColor: `${item.color}80`,
              boxShadow: `0 0 14px ${item.color}90`,
            }}
          />
        </motion.div>
      </div>

      {/* RIGHT SIDE — card or empty */}
      <div className={!isLeft ? 'pl-4 md:pl-8' : ''}>
        {!isLeft && (
          <motion.div
            className="max-w-md"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            <CardContent item={item} align="left" />
          </motion.div>
        )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MOBILE TIMELINE CARD (single-column)
   ═══════════════════════════════════════════════════════════ */
function MobileTimelineCard({
  item,
  index,
}: {
  item: TimelineItem
  index: number
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 })

  return (
    <div ref={ref} className="relative flex gap-4">
      {/* Dot + line */}
      <div className="flex flex-col items-center">
        <motion.div
          className="relative z-10"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.08 }}
        >
          <span
            className="absolute -inset-2 rounded-full animate-ping"
            style={{ background: `${item.color}20` }}
          />
          <span
            className="absolute -inset-3 rounded-full blur-md"
            style={{ background: `${item.color}30` }}
          />
          <span
            className="relative block w-4 h-4 rounded-full border-2"
            style={{
              background: item.color,
              borderColor: `${item.color}80`,
              boxShadow: `0 0 14px ${item.color}90`,
            }}
          />
        </motion.div>
        {/* line segment */}
        {index < timeline.length - 1 && (
          <div
            className="w-px flex-1 mt-2"
            style={{
              background: `linear-gradient(180deg, ${item.color}50, transparent)`,
            }}
          />
        )}
      </div>

      {/* Card */}
      <motion.div
        className="flex-1 pb-12"
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.6,
          delay: 0.15,
          ease: [0.25, 0.46, 0.45, 0.94] as const,
        }}
      >
        <CardContent item={item} align="left" />
      </motion.div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   CARD CONTENT (shared between desktop & mobile)
   ═══════════════════════════════════════════════════════════ */
function CardContent({
  item,
  align,
}: {
  item: TimelineItem
  align: 'left' | 'right'
}) {
  return (
    <div
      className={`group relative rounded-xl border border-white/[0.05] bg-space-50/60 backdrop-blur-md p-5 transition-all duration-300 hover:border-white/[0.12] ${
        align === 'right' ? 'text-right' : 'text-left'
      }`}
      style={{
        boxShadow: `0 0 0 0 ${item.color}00`,
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${item.color}18`
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 0 ${item.color}00`
      }}
    >
      {/* Top accent bar */}
      <div
        className={`absolute top-0 ${
          align === 'right' ? 'right-6' : 'left-6'
        } w-12 h-[2px] rounded-b`}
        style={{ background: item.color }}
      />

      {/* Year badge */}
      <span
        className="inline-block text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full mb-3"
        style={{
          color: item.color,
          background: `${item.color}15`,
          border: `1px solid ${item.color}30`,
        }}
      >
        {item.year}
      </span>

      {/* Title row */}
      <div
        className={`flex items-start gap-3 mb-2 ${
          align === 'right' ? 'flex-row-reverse' : ''
        }`}
      >
        {/* Pulsing emoji */}
        <span className="text-2xl flex-shrink-0 animate-pulse">{item.emoji}</span>
        <h3 className="font-heading text-base md:text-lg font-bold text-white leading-snug">
          {item.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-ghost text-sm leading-relaxed">{item.description}</p>

      {/* Hover connector arrow (desktop only – hidden on mobile) */}
      <div
        className={`hidden md:block absolute top-6 w-3 h-3 rotate-45 border border-white/[0.05] bg-space-50/60 ${
          align === 'right'
            ? '-right-[7px] border-l-0 border-b-0'
            : '-left-[7px] border-r-0 border-t-0'
        }`}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN ACHIEVEMENTS SECTION
   ═══════════════════════════════════════════════════════════ */
export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null)
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  /* Scroll-driven timeline line height */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%'])

  /* Track viewport width for responsive layout */
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section
      id="achievements"
      className="section-padding relative overflow-hidden"
      ref={sectionRef}
    >
      {/* ── Ambient glow blobs ── */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-electric/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-violet/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10" ref={headerRef}>
        {/* ── Section heading ── */}
        <motion.div className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/20 bg-amber-400/5 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono text-amber-400 tracking-wider uppercase">
              Milestones
            </span>
          </motion.div>

          <motion.h2
            className="section-heading gradient-text mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            Achievements & Journey
          </motion.h2>

          <motion.p
            className="section-subheading mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            Key milestones that have shaped my journey from student to startup
            founder
          </motion.p>
        </motion.div>

        {/* ── Desktop Timeline ── */}
        {!isMobile && (
          <div className="hidden md:block relative">
            {/* Scroll-drawing centre line */}
            <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-white/[0.05]" />
            <motion.div
              className="absolute left-1/2 top-0 -translate-x-1/2 w-px origin-top"
              style={{
                height: lineHeight,
                background:
                  'linear-gradient(180deg, #3B82F6, #06B6D4, #8B5CF6, #F59E0B)',
              }}
            />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <TimelineCard key={i} item={item} index={i} />
              ))}
            </div>

            {/* End beacon */}
            <div className="flex justify-center mt-10">
              <motion.div
                className="w-3 h-3 rounded-full bg-electric"
                animate={{
                  boxShadow: [
                    '0 0 6px rgba(59,130,246,0.4)',
                    '0 0 20px rgba(59,130,246,0.7)',
                    '0 0 6px rgba(59,130,246,0.4)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
        )}

        {/* ── Mobile Timeline ── */}
        {isMobile && (
          <div className="md:hidden relative">
            {/* Scroll-drawing left line */}
            <div className="absolute left-[7px] top-0 bottom-0 w-px bg-white/[0.05]" />
            <motion.div
              className="absolute left-[7px] top-0 w-px origin-top"
              style={{
                height: lineHeight,
                background:
                  'linear-gradient(180deg, #3B82F6, #06B6D4, #8B5CF6, #F59E0B)',
              }}
            />

            {timeline.map((item, i) => (
              <MobileTimelineCard key={i} item={item} index={i} />
            ))}
          </div>
        )}

        {/* ── Bottom stat strip ── */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          }}
        >
          {[
            { value: '1st', label: 'IIT Madras i-Summit', icon: '🏆' },
            { value: '10+', label: 'Hackathons Participated', icon: '💼' },
            { value: '1', label: 'Hackathons Won', icon: '🚀' },
            { value: '2024–26', label: 'Journey So Far', icon: '🎯' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.05] bg-space-50/40 backdrop-blur-sm p-4 text-center group hover:border-electric/20 transition-colors duration-300"
            >
              <span className="text-2xl mb-1 block group-hover:animate-bounce transition-transform">
                {stat.icon}
              </span>
              <span className="font-heading text-xl font-bold text-white">
                {stat.value}
              </span>
              <span className="block text-ghost text-xs mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

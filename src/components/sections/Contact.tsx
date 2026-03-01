import { useState, useRef, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import emailjs from '@emailjs/browser'
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'

/* ═══════════════════════════════════════════════════════════
   CONTACT INFO DATA
   ═══════════════════════════════════════════════════════════ */
interface ContactCard {
  icon: typeof Mail
  label: string
  value: string
  href: string
  color: string
}

const contactCards: ContactCard[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sricharanpittasp6@gmail.com',
    href: 'mailto:sricharanpittasp6@gmail.com',
    color: '#3B82F6',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 6300053237',
    href: 'tel:+916300053237',
    color: '#10B981',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Rajkot, Gujarat, India',
    href: 'https://maps.google.com/?q=Rajkot,Gujarat,India',
    color: '#F59E0B',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Sri-Charan-3-1-6',
    href: 'https://github.com/Sri-Charan-3-1-6',
    color: '#8B5CF6',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sri-charan-pitta',
    href: 'https://linkedin.com/in/sri-charan-pitta-219793396',
    color: '#06B6D4',
  },
]

const subjectOptions = [
  'Internship Inquiry',
  'Collaboration',
  'General',
] as const

/* ═══════════════════════════════════════════════════════════
   PARTICLE BURST — success celebration
   ═══════════════════════════════════════════════════════════ */
function ParticleBurst() {
  const particles = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 360
    const dist = 60 + Math.random() * 60
    const x = Math.cos((angle * Math.PI) / 180) * dist
    const y = Math.sin((angle * Math.PI) / 180) * dist
    const colors = ['#3B82F6', '#06B6D4', '#8B5CF6', '#10B981', '#F59E0B']
    return { x, y, color: colors[i % colors.length], size: 3 + Math.random() * 4 }
  })

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ width: p.size, height: p.size, background: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   CONTACT INFO CARD
   ═══════════════════════════════════════════════════════════ */
function InfoCard({
  card,
  delay,
  inView,
}: {
  card: ContactCard
  delay: number
  inView: boolean
}) {
  const Icon = card.icon

  return (
    <motion.a
      href={card.href}
      target={card.href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-white/[0.05] bg-space-50/50 backdrop-blur-md p-4 transition-all duration-300 hover:border-white/[0.12]"
      style={{
        boxShadow: `0 0 0 0 ${card.color}00`,
      }}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }}
      whileHover={{
        boxShadow: `0 0 30px ${card.color}20`,
        borderColor: `${card.color}40`,
      }}
    >
      {/* Icon circle */}
      <div
        className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${card.color}15`, border: `1px solid ${card.color}25` }}
      >
        <Icon className="w-5 h-5" style={{ color: card.color }} />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-mono uppercase tracking-wider text-ghost/60">
          {card.label}
        </p>
        <p className="text-sm text-white/90 truncate group-hover:text-white transition-colors">
          {card.value}
        </p>
      </div>
    </motion.a>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN CONTACT SECTION
   ═══════════════════════════════════════════════════════════ */
export default function Contact() {
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  })
  const { ref: formRef, inView: formInView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  })

  const formElement = useRef<HTMLFormElement>(null)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formElement.current) return

    setSending(true)
    setError('')

    try {
      const key = import.meta.env.VITE_EMAILJS_KEY
      if (key) {
        await emailjs.sendForm(
          'default_service',
          'template_contact',
          formElement.current,
          key,
        )
      }
      setSent(true)
      formElement.current.reset()
      setTimeout(() => setSent(false), 4000)
    } catch {
      setError('Something went wrong. Please try again or email directly.')
    } finally {
      setSending(false)
    }
  }

  /* Shared input styles */
  const inputBase =
    'w-full bg-space-100/80 border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-white placeholder-ghost/40 font-body outline-none transition-all duration-300 focus:border-electric/40 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] focus:bg-space-100'

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      ref={headerRef}
    >
      {/* ── Ambient glow blobs ── */}
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-electric/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-violet/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ── Section heading ── */}
        <motion.div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric/20 bg-electric/5 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <MessageSquare className="w-4 h-4 text-electric" />
            <span className="text-xs font-mono text-electric tracking-wider uppercase">
              Get In Touch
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
            Let's Build Something That Matters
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
            Open to research internships, collaborations, and opportunities in
            AI/ML
          </motion.p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
          ref={formRef}
        >
          {/* ─────── LEFT — Contact Info Cards ─────── */}
          <div className="space-y-4">
            {contactCards.map((card, i) => (
              <InfoCard
                key={card.label}
                card={card}
                delay={i * 0.08}
                inView={formInView}
              />
            ))}

            {/* Decorative "available" badge */}
            <motion.div
              className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.04]"
              initial={{ opacity: 0, y: 20 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm text-emerald-400/80 font-mono">
                Available for internships &amp; collaborations
              </span>
            </motion.div>
          </div>

          {/* ─────── RIGHT — Contact Form ─────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            <form
              ref={formElement}
              onSubmit={handleSubmit}
              className="relative rounded-2xl border border-white/[0.06] bg-space-50/40 backdrop-blur-md p-6 md:p-8 space-y-5"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />

              {/* Name */}
              <div>
                <label className="block text-xs font-mono text-ghost/60 uppercase tracking-wider mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Your name"
                  className={inputBase}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono text-ghost/60 uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="you@example.com"
                  className={inputBase}
                />
              </div>

              {/* Subject dropdown */}
              <div>
                <label className="block text-xs font-mono text-ghost/60 uppercase tracking-wider mb-1.5">
                  Subject
                </label>
                <select name="subject" required className={inputBase + ' appearance-none'}>
                  <option value="" disabled hidden>
                    Select a topic
                  </option>
                  {subjectOptions.map((s) => (
                    <option key={s} value={s} className="bg-space-100 text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-ghost/60 uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your idea or opportunity..."
                  className={inputBase + ' resize-none'}
                />
              </div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    className="text-red-400 text-sm"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <div className="relative pt-2">
                <AnimatePresence mode="wait">
                  {sent ? (
                    /* ── Success state ── */
                    <motion.div
                      key="success"
                      className="relative flex items-center justify-center gap-3 w-full py-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-heading font-semibold text-sm"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Message sent! ✓
                      <ParticleBurst />
                    </motion.div>
                  ) : (
                    /* ── Normal / sending state ── */
                    <motion.button
                      key="submit"
                      type="submit"
                      disabled={sending}
                      className="group relative w-full py-3.5 rounded-lg font-heading font-semibold text-sm tracking-wider uppercase overflow-hidden transition-all duration-300 disabled:opacity-60"
                      style={{
                        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                      }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Pulse glow behind button */}
                      <span className="absolute inset-0 rounded-lg animate-pulse opacity-40 blur-md bg-gradient-to-r from-electric via-violet to-electric" />

                      {/* Shine sweep */}
                      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                      <span className="relative flex items-center justify-center gap-2 text-white">
                        {sending ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

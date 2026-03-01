import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════
   SOCIAL LINKS
   ═══════════════════════════════════════════════════════════ */
const socials = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Sri-Charan-3-1-6',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sri-charan-pitta-219793396',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:sricharanpittasp6@gmail.com',
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] bg-space-50/30 backdrop-blur-sm">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* ── Social links ── */}
        <div className="flex justify-center gap-4 mb-8">
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="group w-10 h-10 rounded-lg border border-white/[0.06] bg-space-100/60 flex items-center justify-center text-ghost/60 transition-all duration-300 hover:border-electric/30 hover:text-electric hover:shadow-glow-blue"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <s.icon className="w-4.5 h-4.5" />
            </motion.a>
          ))}
        </div>

        {/* ── Built by ── */}
        <p className="text-center text-ghost/70 text-sm font-body leading-relaxed mb-2">
          Built by{' '}
          <span className="font-heading font-semibold gradient-text">
            Pitta Sri Charan
          </span>{' '}
          with <span className="text-red-400">❤️</span> and{' '}
          <span className="text-electric">AI</span>
        </p>

        {/* ── Copyright ── */}
        <p className="text-center text-ghost/40 text-xs font-mono mb-4">
          © {new Date().getFullYear()} Pitta Sri Charan. All rights reserved.
        </p>

        {/* ── Tech credits ── */}
        <p className="text-center text-ghost/30 text-[11px] font-body mb-3">
          Crafted with{' '}
          <span className="text-electric/60">React</span> •{' '}
          <span className="text-cyan/60">Three.js</span> •{' '}
          <span className="text-violet/60">Framer Motion</span> •{' '}
          <span className="text-ghost/50">Tailwind CSS</span>
        </p>

        {/* ── Deployed on Kuberns ── */}
        <motion.div
          className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-ghost/35"
          whileHover={{ color: 'rgba(59, 130, 246, 0.6)' }}
        >
          <ExternalLink className="w-3 h-3" />
          Deployed on Kuberns AI ☁️
        </motion.div>
      </div>
    </footer>
  )
}

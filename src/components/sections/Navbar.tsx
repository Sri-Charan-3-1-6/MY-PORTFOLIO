import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Trophy } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  /* Scroll listener — throttled via rAF for smooth 60fps */
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''))
    let ticking = false

    const update = () => {
      setScrolled(window.scrollY > 50)

      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom > 120) {
            current = id
          }
        }
      }
      setActiveSection(current)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass py-3 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* ── Logo — PSC monogram ── */}
        <a
          href="#home"
          className="relative group flex items-center gap-2"
        >
          <span className="font-heading text-xl font-bold tracking-tight px-2.5 py-1 rounded-lg border border-electric/20 bg-electric/5 text-electric transition-all duration-300 group-hover:border-electric/40 group-hover:shadow-glow-blue group-hover:bg-electric/10">
            PSC
          </span>
        </a>

        {/* ── Desktop links ── */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-electric'
                    : 'text-ghost hover:text-white'
                }`}
              >
                {link.label}
                {/* Active indicator dot */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-electric"
                    style={{ boxShadow: '0 0 8px rgba(59,130,246,0.6)' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* ── Right side: badge + CTA ── */}
        <div className="hidden md:flex items-center gap-3">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-[11px] font-mono text-amber-400 tracking-wide">
            <Trophy className="w-3 h-3" />
            IIT Madras Winner
          </span>
          <a href="#contact" className="btn-neon text-xs">
            Let's Talk
          </a>
        </div>

        {/* ── Mobile toggle ── */}
        <button
          className="md:hidden text-ghost hover:text-electric transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="md:hidden fixed top-0 right-0 h-full w-72 bg-space-50/95 backdrop-blur-xl border-l border-white/[0.06] z-50 flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Close button */}
              <div className="flex justify-end p-5">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-ghost hover:text-electric transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col px-6 gap-1">
                {navLinks.map((link, i) => {
                  const id = link.href.replace('#', '')
                  const isActive = activeSection === id
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'text-electric bg-electric/5 border-l-2 border-electric'
                          : 'text-ghost hover:text-white hover:bg-white/[0.03]'
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05 }}
                    >
                      {link.label}
                    </motion.a>
                  )
                })}
              </div>

              {/* Bottom section */}
              <div className="mt-auto p-6 space-y-3">
                <span className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-amber-400/20 bg-amber-400/5 text-[11px] font-mono text-amber-400 tracking-wide w-fit">
                  <Trophy className="w-3 h-3" />
                  IIT Madras Winner
                </span>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-neon text-xs block text-center"
                >
                  Let's Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

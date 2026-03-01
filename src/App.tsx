import { useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

// ── Section components ─────────────────────────────────────
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Achievements from '@/components/sections/Achievements'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

// ── UI overlays ────────────────────────────────────────────
import LoadingScreen from '@/components/ui/LoadingScreen'
import ScrollProgress from '@/components/ui/ScrollProgress'
import BackToTop from '@/components/ui/BackToTop'
import FloatingResume from '@/components/ui/FloatingResume'
import AIChatWidget from '@/components/ui/AIChatWidget'

// ── Magnetic cursor hook (dot + ring) — GPU-optimised ─────
function useMagneticCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let visible = false

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      // Use translate3d (composite-only) instead of left/top (layout-triggering)
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      if (!visible) {
        dot.style.opacity = '1'
        ring.style.opacity = '1'
        visible = true
      }
    }

    const onLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
      visible = false
    }

    // Expand on interactive elements
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor-hover]')
      ) {
        dot.classList.add('cursor-dot-expanded')
        ring.classList.add('cursor-ring-expanded')
      }
    }

    const onOut = () => {
      dot.classList.remove('cursor-dot-expanded')
      ring.classList.remove('cursor-ring-expanded')
    }

    // Smooth ring follow using translate3d (composite-only)
    let rafId: number
    function followRing() {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(followRing)
    }
    rafId = requestAnimationFrame(followRing)

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout', onOut, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  return { dotRef, ringRef }
}

// ── Main portfolio single-page layout ──────────────────────
function Portfolio() {
  const { dotRef, ringRef } = useMagneticCursor()

  return (
    <div className="relative min-h-screen bg-space text-white bg-grid">
      {/* Magnetic cursor — dot + ring */}
      <div ref={dotRef} id="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ringRef} id="cursor-ring" style={{ opacity: 0 }} />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Ambient background glow blobs — GPU promoted with will-change */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" style={{ willChange: 'auto', contain: 'strict' }}>
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-electric/5 rounded-full blur-[120px]" style={{ willChange: 'transform' }} />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-violet/5 rounded-full blur-[100px]" style={{ willChange: 'transform' }} />
        <div className="absolute top-3/4 left-1/2 w-[300px] h-[300px] bg-cyan/5 rounded-full blur-[80px]" style={{ willChange: 'transform' }} />
      </div>

      {/* Scanline overlay */}
      <div className="scanline-overlay fixed inset-0 pointer-events-none z-[1]" />

      {/* Page content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
        <Footer />
      </div>

      {/* Floating UI */}
      <AIChatWidget />
      <BackToTop />
      <FloatingResume />
    </div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const handleLoadComplete = useCallback(() => setLoading(false), [])

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <LoadingScreen key="loader" onComplete={handleLoadComplete} />
      ) : (
        <motion.div
          key="portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Routes>
            <Route path="/" element={<Portfolio />} />
          </Routes>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App

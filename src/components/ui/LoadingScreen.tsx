import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════
   PARTICLE LETTER — Each letter built from tiny particles
   ═══════════════════════════════════════════════════════════ */
function ParticleLetter({ char, delay }: { char: string; delay: number }) {
  return (
    <motion.span
      className="inline-block font-heading text-6xl md:text-8xl font-bold relative"
      initial={{ opacity: 0, y: 40, filter: 'blur(12px)', scale: 0.5 }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }}
    >
      {/* Particle trail behind the letter */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: 3 + Math.random() * 4,
            height: 3 + Math.random() * 4,
            background:
              i % 3 === 0
                ? '#3B82F6'
                : i % 3 === 1
                ? '#06B6D4'
                : '#8B5CF6',
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          initial={{
            opacity: 1,
            scale: 1,
            x: (Math.random() - 0.5) * 120,
            y: (Math.random() - 0.5) * 120,
          }}
          animate={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          transition={{ duration: 1, delay: delay + 0.1 + i * 0.04 }}
        />
      ))}
      <span className="gradient-text">{char}</span>
    </motion.span>
  )
}

/* ═══════════════════════════════════════════════════════════
   LOADING SCREEN
   ═══════════════════════════════════════════════════════════ */
export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void
}) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Animate progress 0 → 100 over ~2.2s
    const start = performance.now()
    const duration = 2200

    function tick(now: number) {
      const elapsed = now - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        requestAnimationFrame(tick)
      }
    }
    requestAnimationFrame(tick)

    // Fire completion callback
    const timer = setTimeout(onComplete, 2500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-space flex flex-col items-center justify-center overflow-hidden"
      exit={{
        scale: 1.15,
        opacity: 0,
        filter: 'blur(10px)',
      }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }}
    >
      {/* Ambient glow */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-electric/10 blur-[120px] pointer-events-none" />

      {/* Particle letters */}
      <div className="flex items-center gap-3 md:gap-5 mb-10">
        {['P', 'S', 'C'].map((ch, i) => (
          <ParticleLetter key={ch} char={ch} delay={0.2 + i * 0.25} />
        ))}
      </div>

      {/* Loading bar */}
      <div className="w-56 md:w-72 relative">
        {/* Track */}
        <div className="h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, #3B82F6, #06B6D4, #8B5CF6)',
            }}
          />
        </div>

        {/* Label */}
        <motion.p
          className="text-ghost/50 text-xs font-mono mt-4 text-center tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Initializing AI Systems...
        </motion.p>

        {/* Percentage */}
        <motion.p
          className="text-electric/40 text-[10px] font-mono mt-1 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {Math.round(progress)}%
        </motion.p>
      </div>

      {/* Corner accent lines */}
      <div className="absolute top-6 left-6 w-12 h-12 border-l border-t border-electric/20" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-electric/20" />
    </motion.div>
  )
}

import { useEffect, useState, useRef } from 'react'

/**
 * Animates a number from 0 → target over `duration` ms
 * using requestAnimationFrame for buttery smoothness.
 */
export function useCountUp(
  target: number,
  duration = 2000,
  startOnMount = false,
) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(startOnMount)
  const rafRef = useRef<number>(0)

  function trigger() {
    setStarted(true)
  }

  useEffect(() => {
    if (!started) return

    const start = performance.now()

    function step(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      }
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [started, target, duration])

  return { value, trigger }
}

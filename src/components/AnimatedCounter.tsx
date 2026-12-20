import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
  style?: React.CSSProperties
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1150,
  className,
  style,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(prefersReduced || value === 0 ? value : 0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView || startedRef.current || prefersReduced || value === 0) return
    startedRef.current = true

    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value, duration, prefersReduced])

  const shown = prefersReduced ? value : display

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} style={style}>
      {prefix}
      {shown.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

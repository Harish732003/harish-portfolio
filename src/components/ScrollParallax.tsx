import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { type ReactNode, useRef } from 'react'

interface ScrollParallaxProps {
  children: ReactNode
  className?: string
  yFrom?: number
  yTo?: number
  scaleFrom?: number
  scaleTo?: number
  opacityFrom?: number
  offset?: [
    `${'start' | 'center' | 'end'} ${number}%` | 'start end' | 'end start',
    `${'start' | 'center' | 'end'} ${number}%` | 'start end' | 'end start',
  ]
}

/**
 * Continuous scroll-scrubbed wrapper driven by Framer Motion useScroll + spring,
 * synced cleanly with Lenis smooth scrolling.
 */
export function ScrollParallax({
  children,
  className,
  yFrom = 36,
  yTo = -16,
  scaleFrom = 0.97,
  scaleTo = 1,
  opacityFrom = 0.55,
  offset = ['start 96%', 'end 20%'],
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
    restDelta: 0.001,
  })

  const y = useTransform(smoothProgress, [0, 0.55, 1], [yFrom, 0, yTo])
  const scale = useTransform(smoothProgress, [0, 0.45, 1], [scaleFrom, scaleTo, scaleTo])
  const opacity = useTransform(smoothProgress, [0, 0.28, 1], [opacityFrom, 1, 1])

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full" style={{ y, scale, opacity }}>
        {children}
      </motion.div>
    </div>
  )
}

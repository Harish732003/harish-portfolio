import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface TypewriterTextProps {
  text: string
  delay?: number
  speedMs?: number
  className?: string
}

/**
 * Scroll-triggered fast typewriter reveal for experience highlights.
 * Preserves full text cleanly for screen readers and reduced-motion users.
 */
export function TypewriterText({
  text,
  delay = 0,
  speedMs = 11,
  className,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const prefersReduced = useReducedMotion()
  const [count, setCount] = useState(prefersReduced ? text.length : 0)

  useEffect(() => {
    if (prefersReduced || !inView) return

    let index = 0
    let intervalId = 0
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 2
        if (index >= text.length) {
          setCount(text.length)
          window.clearInterval(intervalId)
        } else {
          setCount(index)
        }
      }, speedMs)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [inView, text, delay, speedMs, prefersReduced])

  const shownCount = prefersReduced ? text.length : count
  const showCaret = inView && shownCount < text.length && !prefersReduced

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, shownCount)}
        {showCaret && (
          <span
            className="caret-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] align-baseline"
            style={{ backgroundColor: 'var(--accent)' }}
          />
        )}
      </span>
    </span>
  )
}

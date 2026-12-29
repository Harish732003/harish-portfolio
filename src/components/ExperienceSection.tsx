import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { PORTFOLIO_CONFIG } from '../data/portfolio'
import { Reveal } from './Reveal'
import { ScrollParallax } from './ScrollParallax'
import { TypewriterText } from './TypewriterText'

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  })

  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'ORG LINKED India Pvt. Ltd.': true,
  })

  const toggle = (company: string) =>
    setExpanded((prev) => ({ ...prev, [company]: !prev[company] }))

  return (
    <div
      ref={timelineRef}
      className="relative mt-12 ml-2 border-l pl-6 sm:ml-3 sm:pl-9"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Scroll-drawn glowing accent timeline beam */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 -left-px w-[2px] origin-top rounded-full"
        style={{
          background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-bright) 100%)',
          scaleY: prefersReduced ? 1 : lineScale,
        }}
      />

      <div className="space-y-7">
        {PORTFOLIO_CONFIG.experience.map((item, idx) => {
          const isOpen = Boolean(expanded[item.company])
          return (
            <ScrollParallax
              key={`${item.company}-${item.role}`}
              yFrom={32 + idx * 8}
              yTo={-10}
              scaleFrom={0.97}
              opacityFrom={0.45}
            >
              <Reveal delay={idx * 0.04}>
                <article className="relative">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[30px] h-3 w-3 rounded-full border-2 sm:-left-[43px]"
                  style={{
                    backgroundColor: idx === 0 ? 'var(--accent)' : 'var(--bg)',
                    borderColor: idx === 0 ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                />

                <div className="card-premium rounded-2xl p-6 sm:p-7">
                  {/* Header row */}
                  <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                    <div>
                      <span
                        className="font-mono text-[11px] font-medium"
                        style={{ color: 'var(--fg-faint)' }}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-[1.4rem]">
                        {item.company}
                      </h3>
                      <p
                        className="mt-0.5 text-sm font-medium sm:text-[15px]"
                        style={{ color: 'var(--accent)' }}
                      >
                        <TypewriterText text={item.role} speedMs={15} />
                      </p>
                    </div>
                    <span
                      className="inline-flex w-fit shrink-0 rounded-full border px-3 py-1 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: idx === 0 ? 'var(--accent-border)' : 'var(--border)',
                        color: idx === 0 ? 'var(--accent)' : 'var(--fg-muted)',
                      }}
                    >
                      {item.period}
                      {item.location ? ` · ${item.location}` : ''}
                    </span>
                  </div>

                  {/* Context paragraph */}
                  <p
                    className="mt-4 max-w-[70ch] text-sm leading-relaxed sm:text-[15px]"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    <TypewriterText text={item.context} delay={80} speedMs={6} />
                  </p>

                  {/* Visual Flow Strip */}
                  <div
                    className="mt-5 rounded-xl border p-4"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <p
                      className="mb-2.5 font-mono text-[10.5px] font-semibold tracking-wide uppercase"
                      style={{ color: 'var(--fg-faint)' }}
                    >
                      {item.flowHeading}
                    </p>
                    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                      {item.flowSteps.map((step, sIdx) => (
                        <div key={step} className="flex items-center gap-2">
                          <span
                            className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium sm:w-auto sm:py-1"
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--fg)',
                            }}
                          >
                            {step}
                          </span>
                          {sIdx < item.flowSteps.length - 1 && (
                            <ArrowRight
                              className="hidden h-3.5 w-3.5 shrink-0 sm:block"
                              style={{ color: 'var(--accent)' }}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mt-5">
                    <p
                      className="mb-2.5 font-mono text-[10.5px] font-semibold tracking-wide uppercase"
                      style={{ color: 'var(--accent)' }}
                    >
                      Achievements
                    </p>
                    <ul
                      className="max-w-[70ch] space-y-2 text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {item.achievements.map((ach) => (
                        <li key={ach} className="flex gap-2.5">
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0"
                            style={{ color: 'var(--accent)' }}
                            aria-hidden="true"
                          />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expandable full breakdown ("What I actually do/did here") */}
                  <div
                    className="mt-5 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(item.company)}
                      aria-expanded={isOpen}
                      className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-medium transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--fg)' }}
                    >
                      <span>
                        {isOpen ? 'Hide' : 'Show'} full breakdown ({item.details.length})
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--accent)' }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {item.details.map((detail, dIdx) => (
                              <div
                                key={detail.label}
                                className={`rounded-xl border p-4 ${
                                  item.details.length % 2 === 1 && dIdx === item.details.length - 1
                                    ? 'sm:col-span-2'
                                    : ''
                                }`}
                                style={{
                                  backgroundColor: 'var(--bg-soft)',
                                  borderColor: 'var(--border)',
                                }}
                              >
                                <p className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>
                                  {detail.label}
                                </p>
                                <p
                                  className="mt-1.5 text-[13px] leading-relaxed"
                                  style={{ color: 'var(--fg-muted)' }}
                                >
                                  {detail.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </article>
            </Reveal>
          </ScrollParallax>
          )
        })}
      </div>
    </div>
  )
}

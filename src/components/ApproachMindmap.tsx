import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Code2, LineChart, Search, Send } from 'lucide-react'
import { useRef } from 'react'
import { PORTFOLIO_CONFIG } from '../data/portfolio'

const STEP_ICONS = [Search, Code2, Send, LineChart]

export function ApproachMindmap() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 92%', 'center 62%'],
  })

  const draw = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })
  const branchProgress = useTransform(draw, [0, 0.85], [prefersReduced ? 1 : 0, 1])

  const steps = PORTFOLIO_CONFIG.sprintSteps

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop Mindmap Canvas (lg+) */}
      <div className="relative hidden lg:block">
        <div className="relative grid grid-cols-12 items-center gap-6 py-4">
          {/* Animated SVG Curved Connector Branches behind nodes */}
          <svg
            viewBox="0 0 1200 480"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Left top branch: hub -> step 01 */}
            <motion.path
              d="M 520 240 C 455 240, 445 115, 392 115"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            {/* Left bottom branch: hub -> step 02 */}
            <motion.path
              d="M 520 240 C 455 240, 445 365, 392 365"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            {/* Right top branch: hub -> step 03 */}
            <motion.path
              d="M 680 240 C 745 240, 755 115, 808 115"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            {/* Right bottom branch: hub -> step 04 */}
            <motion.path
              d="M 680 240 C 745 240, 755 365, 808 365"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            {/* Endpoint focal dots */}
            {[
              [392, 115],
              [392, 365],
              [808, 115],
              [808, 365],
            ].map(([cx, cy], idx) => (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r="5"
                fill="var(--accent)"
                style={{ opacity: branchProgress }}
              />
            ))}
          </svg>

          {/* Left Column: 01 & 02 */}
          <div className="relative z-10 col-span-4 space-y-10">
            {[steps[0], steps[1]].map((step, i) => {
              const Icon = STEP_ICONS[i]
              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: prefersReduced ? 1 : 0, x: prefersReduced ? 0 : -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="card-premium rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="icon-well inline-flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    </span>
                    <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {step.description}
                  </p>
                  <div
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    Output: {step.output}
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* Center Hub Node */}
          <div className="relative z-10 col-span-4 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, scale: prefersReduced ? 1 : 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border-2 p-6 text-center shadow-[0_24px_60px_-20px_rgba(29,78,216,0.45)]"
              style={{
                background: 'linear-gradient(145deg, #0A0A0A 0%, #1D4ED8 100%)',
                borderColor: 'rgba(147, 197, 253, 0.5)',
                color: '#FFFFFF',
              }}
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-blue-200 uppercase">
                Core Loop
              </span>
              <p className="font-display mt-1.5 text-xl font-semibold leading-tight text-white">
                SEO + GEO
                <br />
                Sprint
              </p>
              <span className="mt-2 font-mono text-[10px] text-blue-100/80">
                4 stages · Weekly
              </span>
            </motion.div>
          </div>

          {/* Right Column: 03 & 04 */}
          <div className="relative z-10 col-span-4 space-y-10">
            {[steps[2], steps[3]].map((step, i) => {
              const Icon = STEP_ICONS[i + 2]
              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: prefersReduced ? 1 : 0, x: prefersReduced ? 0 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.16 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="card-premium rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="icon-well inline-flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    </span>
                    <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {step.description}
                  </p>
                  <div
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    Output: {step.output}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Vertical Connected Mindmap */}
      <div className="relative lg:hidden">
        <div
          className="mx-auto mb-6 flex h-24 w-52 flex-col items-center justify-center rounded-2xl text-center shadow-lg"
          style={{
            background: 'linear-gradient(145deg, #0A0A0A 0%, #1D4ED8 100%)',
            color: '#FFFFFF',
          }}
        >
          <span className="font-mono text-[10px] tracking-[0.14em] text-blue-200 uppercase">
            Core Loop
          </span>
          <p className="font-display mt-0.5 text-lg font-semibold">SEO + GEO Sprint</p>
        </div>

        <div
          className="relative ml-4 space-y-5 border-l-2 pl-6"
          style={{ borderColor: 'var(--accent-border)' }}
        >
          {steps.map((step, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="card-premium relative rounded-2xl p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2"
                  style={{
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--bg)',
                  }}
                />
                <div className="flex items-center justify-between">
                  <span className="icon-well inline-flex h-9 w-9 items-center justify-center rounded-xl">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {step.description}
                </p>
                <p
                  className="mt-3 font-mono text-[11px]"
                  style={{ color: 'var(--accent)' }}
                >
                  Output: {step.output}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Wrench, X } from 'lucide-react'
import { useEffect } from 'react'
import type { CaseStudy } from '../data/portfolio'
import { AnimatedCounter } from './AnimatedCounter'

interface CaseStudyModalProps {
  study: CaseStudy | null
  onClose: () => void
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.documentElement.classList.add('lenis-stopped')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.documentElement.classList.remove('lenis-stopped')
    }
  }, [study, onClose])

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07090D]/62 backdrop-blur-sm"
          />

          <motion.article
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="card-premium relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            style={{ color: 'var(--fg)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    Case {study.index}
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--fg-muted)',
                    }}
                  >
                    {study.tag}
                  </span>
                </div>
                <h3
                  id="case-study-modal-title"
                  className="text-xl font-semibold tracking-tight sm:text-2xl"
                >
                  {study.title}
                </h3>
                <p className="mt-1 text-sm" style={{ color: 'var(--fg-muted)' }}>
                  {study.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="icon-well inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-opacity hover:opacity-80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="mt-6 flex flex-wrap items-baseline gap-3 rounded-xl border px-4 py-3.5"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border)',
              }}
            >
              <span
                className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--accent)' }}
              >
                <AnimatedCounter
                  value={study.metricNumber}
                  prefix={study.metricPrefix}
                  suffix={study.metricSuffix}
                />
              </span>
              <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {study.metricLabel}
              </span>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4
                  className="font-mono text-xs font-medium"
                  style={{ color: 'var(--fg-faint)' }}
                >
                  01 · Problem
                </h4>
                <p
                  className="mt-2 max-w-[65ch] text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {study.problem}
                </p>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                <h4
                  className="flex items-center gap-2 font-mono text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  <span className="icon-well inline-flex h-6 w-6 items-center justify-center rounded-md">
                    <Wrench className="h-3.5 w-3.5" />
                  </span>
                  <span>02 · What I Built / Changed</span>
                </h4>
                <p
                  className="mt-2.5 max-w-[65ch] text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {study.whatIDid}
                </p>
              </div>

              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                }}
              >
                <h4
                  className="flex items-center gap-2 font-mono text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>03 · Result</span>
                </h4>
                <p className="mt-2 text-sm font-medium leading-relaxed sm:text-[15px]">
                  {study.result}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              <h4
                className="mb-2.5 font-mono text-xs font-medium"
                style={{ color: 'var(--fg-faint)' }}
              >
                Tools &amp; methods
              </h4>
              <div className="flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border px-3 py-1 font-mono text-[11.5px]"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--fg-muted)',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                {study.links?.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-fg)',
                    }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--fg-muted)',
                }}
              >
                Close (Esc)
              </button>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  )
}

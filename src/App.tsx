import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  Copy,
  Download,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Play,
  Search,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import footerValley from './assets/footer-valley.jpg'
import heroValley from './assets/hero-valley.jpg'
import iconAutomation from './assets/icon-automation.jpg'
import iconContent from './assets/icon-content.jpg'
import iconGeo from './assets/icon-geo.jpg'
import iconSeo from './assets/icon-seo.jpg'
import { AnimatedCounter } from './components/AnimatedCounter'
import { ApproachMindmap } from './components/ApproachMindmap'
import { CaseStudyModal } from './components/CaseStudyModal'
import { ExperienceSection } from './components/ExperienceSection'
import { FlyersGallery } from './components/FlyersGallery'
import { IntroVideoOverlay } from './components/IntroVideoOverlay'
import { Navbar } from './components/Navbar'
import { Reveal } from './components/Reveal'
import { ScrollParallax } from './components/ScrollParallax'
import { SilkGradientHero } from './components/SilkGradientHero'
import { StackCharacters } from './components/StackCharacters'
import { Toast } from './components/Toast'
import {
  type CaseStudy,
  type CaseStudyCategory,
  PORTFOLIO_CONFIG,
} from './data/portfolio'

const CATEGORIES: CaseStudyCategory[] = [
  'All',
  'Lead Gen & Ops',
  'SEO & GEO',
  'Web & Apps',
]

const PILLAR_3D_ICONS = {
  search: iconSeo,
  sparkles: iconGeo,
  workflow: iconAutomation,
  fileText: iconContent,
}

const STACK_GROUP_ICONS: Record<string, typeof Search> = {
  'Lead Gen & Enrichment': Zap,
  'Zoho & Automation': Workflow,
  'AI Models & Agentic Tools': Bot,
  'SEO, Analytics & Build': BarChart3,
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

/**
 * Animated graph + counting card preview for each case study.
 */
function CaseStudyVisual({ study, index }: { study: CaseStudy; index: number }) {
  const prefersReduced = useReducedMotion()
  const visualRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-22, 22])
  const img = index % 2 === 0 ? heroValley : footerValley
  const positions = [
    'object-center',
    'object-left-top',
    'object-right-bottom',
    'object-left-bottom',
    'object-right-top',
    'object-center',
  ]

  return (
    <div
      ref={visualRef}
      className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-xl border p-5 sm:min-h-[340px] sm:p-8"
      style={{ borderColor: 'var(--border)' }}
    >
      <motion.img
        src={img}
        alt=""
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgY }}
        className={`absolute inset-0 h-[118%] w-full -top-[9%] object-cover ${positions[index % positions.length]} scale-105 transition-transform duration-700 group-hover:scale-110`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(7,10,18,0.34) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[330px] space-y-2.5">
        <div className="glass-metric-card rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px]" style={{ color: 'var(--fg-faint)' }}>
              Case {study.index}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {study.tag}
            </span>
          </div>

          <div className="mt-3 flex items-end justify-between gap-3">
            <div>
              <p
                className="font-display text-3xl font-semibold tracking-tight sm:text-[2.3rem]"
                style={{ color: 'var(--accent)' }}
              >
                <AnimatedCounter
                  value={study.metricNumber}
                  prefix={study.metricPrefix}
                  suffix={study.metricSuffix}
                />
              </p>
              <p className="mt-1 text-xs leading-snug" style={{ color: 'var(--fg-muted)' }}>
                {study.metricLabel}
              </p>
            </div>

            {/* Animated SVG mini-graph per project */}
            {study.id === 'linkedin-lead-gen' && (
              <svg viewBox="0 0 88 46" className="h-11 w-22 shrink-0" aria-hidden="true">
                {[
                  { x: 4, h: 14 },
                  { x: 24, h: 24 },
                  { x: 44, h: 32 },
                  { x: 64, h: 42 },
                ].map((bar, i) => (
                  <motion.rect
                    key={bar.x}
                    x={bar.x}
                    width="14"
                    rx="4"
                    fill="var(--accent)"
                    fillOpacity={0.35 + i * 0.2}
                    initial={{ height: prefersReduced ? bar.h : 0, y: prefersReduced ? 44 - bar.h : 44 }}
                    whileInView={{ height: bar.h, y: 44 - bar.h }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </svg>
            )}

            {study.id === 'elint-systems' && (
              <svg viewBox="0 0 92 44" className="h-11 w-24 shrink-0" aria-hidden="true">
                <motion.path
                  d="M 4 38 C 20 34, 30 28, 46 22 C 62 16, 72 10, 86 6"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: prefersReduced ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx="86"
                  cy="6"
                  r="4"
                  fill="var(--accent)"
                  initial={{ scale: prefersReduced ? 1 : 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.85, duration: 0.25 }}
                />
              </svg>
            )}

            {study.id === 'orglinked' && (
              <span className="icon-well inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Globe className="h-5 w-5" />
              </span>
            )}

            {study.id === 'geo-system' && (
              <span className="icon-well inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Bot className="h-5 w-5" />
              </span>
            )}

            {study.id === 'optimuss-orglinked' && (
              <span className="icon-well inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Layers className="h-5 w-5" />
              </span>
            )}

            {study.id === 'zoho-ecosystem' && (
              <span className="icon-well inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Workflow className="h-5 w-5" />
              </span>
            )}
          </div>

          {/* Animated success ratio bar for Lead Gen */}
          {study.secondaryStat && (
            <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--fg-muted)' }}>{study.secondaryStat.label}</span>
                <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                  <AnimatedCounter
                    value={study.secondaryStat.number}
                    suffix={study.secondaryStat.suffix}
                  />
                </span>
              </div>
              <div
                className="mt-1.5 h-2 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--accent-soft)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                  initial={{ width: prefersReduced ? '89%' : '0%' }}
                  whileInView={{ width: '89%' }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Second frosted card layer */}
        {study.id === 'linkedin-lead-gen' ? (
          <div className="glass-metric-card flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 font-mono text-[10.5px]">
            <span style={{ color: 'var(--fg)' }}>LinkedIn (Gated)</span>
            <span style={{ color: 'var(--accent)' }}>Emails + Phones</span>
            <span style={{ color: 'var(--fg-muted)' }}>₹0 Paid</span>
          </div>
        ) : study.id === 'geo-system' ? (
          <div className="glass-metric-card grid grid-cols-2 gap-1.5 rounded-xl p-2.5 text-center font-mono text-[10px] sm:grid-cols-3">
            {['ChatGPT', 'Perplexity', 'Gemini', 'Claude', 'AI Overviews', 'JSON-LD'].map(
              (engine) => (
                <span
                  key={engine}
                  className="flex items-center justify-center rounded-md border px-2 py-1 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                    color: 'var(--fg)',
                  }}
                >
                  {engine}
                </span>
              )
            )}
          </div>
        ) : study.id === 'zoho-ecosystem' ? (
          <div className="glass-metric-card flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 font-mono text-[10.5px]">
            <span style={{ color: 'var(--fg)' }}>CRM · Recruit</span>
            <span style={{ color: 'var(--accent)' }}>⇄ Flow ⇄</span>
            <span style={{ color: 'var(--fg)' }}>Desk · Deluge</span>
          </div>
        ) : (
          <div className="glass-metric-card flex flex-wrap gap-1.5 rounded-xl px-3.5 py-2.5">
            {study.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="rounded-full border px-2 py-0.5 font-mono text-[10px]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--fg)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {tool}
              </span>
            ))}
            {study.tools.length > 3 && (
              <span className="rounded-full px-2 py-0.5 font-mono text-[10px]" style={{ color: 'var(--fg-muted)' }}>
                +{study.tools.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const prefersReduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const heroRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroSmooth = useSpring(heroProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  })
  const heroBgY = useTransform(heroSmooth, [0, 1], [0, 90])
  const heroBgScale = useTransform(heroSmooth, [0, 1], [1, 1.07])
  const heroCenterY = useTransform(heroSmooth, [0, 1], [0, -85])
  const heroCenterScale = useTransform(heroSmooth, [0, 1], [1, 0.94])
  const heroCenterOpacity = useTransform(heroSmooth, [0, 0.85], [1, 0.12])
  const heroMetricsY = useTransform(heroSmooth, [0, 1], [0, -34])

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    }
    return 'light'
  })
  const [activeSection, setActiveSection] = useState('work')
  const [selectedCategory, setSelectedCategory] = useState<CaseStudyCategory>('All')
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null)
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return true
  })
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('hk-theme', theme)
    } catch {
      // storage blocked
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#07090D' : '#FFFFFF')
    }
  }, [theme])

  useEffect(() => {
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  // Lock Lenis during intro overlay or case study modal, and resize on layout filter changes
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (showIntro || activeStudy) lenis.stop()
    else lenis.start()
  }, [showIntro, activeStudy])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    const t = window.setTimeout(() => lenis.resize(), 360)
    return () => window.clearTimeout(t)
  }, [selectedCategory])

  useEffect(() => {
    const ids = ['work', 'approach', 'experience', 'stack', 'samples', 'contact']
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToHref = useCallback((href: string) => {
    if (href === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 0.9 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.querySelector(href)
    if (!target) return
    if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -80, duration: 0.95 })
    else target.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
      setCopiedKey(null)
    }, 2000)
  }, [])

  const handleCopy = useCallback(
    async (value: string, key: 'email' | 'phone', label: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopiedKey(key)
        showToast(`Copied ${label}: ${value}`)
      } catch {
        showToast(`Copy manually: ${value}`)
      }
    },
    [showToast]
  )

  const filteredStudies = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_CONFIG.caseStudies
    return PORTFOLIO_CONFIG.caseStudies.filter((s) =>
      s.categories.includes(selectedCategory)
    )
  }, [selectedCategory])

  const handleCloseIntro = useCallback(() => {
    setShowIntro(false)
  }, [])

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroVideoOverlay open={showIntro} onComplete={handleCloseIntro} />

      <div
        id="top"
        className="min-h-screen"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
      >
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          activeSection={activeSection}
          onNavigate={scrollToHref}
        />

        <main>
          {/* MOBBIN-STYLE FULL-SCREEN HERO WITH SILK WEBGL GRADIENT & LENIS PARALLAX */}
          <section
            ref={heroRef}
            className="relative flex min-h-[calc(100svh-74px)] flex-col justify-between overflow-hidden px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8"
          >
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
              className="pointer-events-none absolute inset-0"
            >
              <SilkGradientHero theme={theme} />
            </motion.div>

            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { y: heroCenterY, scale: heroCenterScale, opacity: heroCenterOpacity }
              }
              className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center"
            >
              {/* Single H1 styled like Uploaded Image 1 */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-balance text-[2.45rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[4.8rem]"
              >
                Where{' '}
                <span
                  className="hero-inline-badge mx-1 h-[0.95em] w-[0.95em] text-white"
                  style={{
                    background: 'linear-gradient(145deg, #2563EB 0%, #1D4ED8 100%)',
                  }}
                  aria-hidden="true"
                >
                  <Search className="h-[0.5em] w-[0.5em]" strokeWidth={2.4} />
                </span>{' '}
                SEO,
                <br />
                AI search{' '}
                <span
                  className="hero-inline-badge mx-1 h-[0.95em] w-[0.95em] text-white"
                  style={{
                    background: 'linear-gradient(145deg, #0A0A0A 0%, #1E293B 100%)',
                  }}
                  aria-hidden="true"
                >
                  <Sparkles className="h-[0.5em] w-[0.5em]" strokeWidth={2.2} />
                </span>{' '}
                GEO, and
                <br />
                growth ops{' '}
                <span
                  className="hero-inline-badge mx-1 h-[0.95em] w-[0.95em] text-white"
                  style={{
                    background: 'linear-gradient(145deg, #3B82F6 0%, #0A0A0A 100%)',
                  }}
                  aria-hidden="true"
                >
                  <Zap className="h-[0.5em] w-[0.5em]" strokeWidth={2.2} />
                </span>{' '}
                work.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-6 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-200"
              >
                {PORTFOLIO_CONFIG.hero.subheadline}
              </motion.p>

              {/* Centered pill CTAs echoing Uploaded Image 1 */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => scrollToHref('#work')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-[0_10px_24px_-8px_rgba(10,12,18,0.38)] transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-fg)',
                  }}
                >
                  <span>View Case Studies</span>
                </button>

                <a
                  href={PORTFOLIO_CONFIG.contact.resumeUrl}
                  download={PORTFOLIO_CONFIG.contact.resumeFilename}
                  className="card-premium inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
                  style={{ color: 'var(--fg)' }}
                >
                  <Download className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span>Download Resume</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleReplayIntro}
                  className="card-premium inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
                  style={{ color: 'var(--fg)' }}
                >
                  <Play className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span>Play Intro</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Compact Impact Strip anchored neatly at the bottom of the hero viewport */}
            <motion.div
              style={prefersReduced ? undefined : { y: heroMetricsY }}
              className="relative z-10 mx-auto mt-10 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            >
              {PORTFOLIO_CONFIG.hero.metrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="card-soft rounded-2xl px-4 py-4 text-center"
                >
                  <p
                    className="font-display text-2xl font-semibold tracking-tight sm:text-[1.9rem]"
                    style={{ color: idx < 2 ? 'var(--accent)' : 'var(--fg)' }}
                  >
                    <AnimatedCounter
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </p>
                  <p
                    className="mt-1 text-[11.5px] leading-snug sm:text-xs"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* CAPABILITIES: 3D PREMIUM ICONS */}
          <section
            aria-labelledby="pillars-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <h2
                    id="pillars-heading"
                    className="max-w-md text-3xl leading-[1.1] sm:text-[2.75rem]"
                  >
                    What I actually own.
                  </h2>
                  <p
                    className="max-w-[46ch] text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    Four lanes where I run execution directly: crawl health, AI search citations,
                    zero-cost lead enrichment, and production marketing collateral.
                  </p>
                </div>
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PORTFOLIO_CONFIG.pillars.map((pillar, idx) => (
                  <ScrollParallax
                    key={pillar.title}
                    className="h-full"
                    yFrom={32 + idx * 14}
                    yTo={-10 - idx * 5}
                    scaleFrom={0.95}
                    opacityFrom={0.45}
                  >
                    <Reveal delay={idx * 0.05} className="h-full">
                      <article className="card-premium group flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1">
                      <div>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--fg-faint)' }}>
                          {pillar.index}
                        </span>

                        {/* 3D Sculpted Studio Icon Render */}
                        <div className="my-5 flex items-center justify-center">
                          <div
                            className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border p-2 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105"
                            style={{
                              backgroundColor: '#FFFFFF',
                              borderColor: 'var(--border)',
                              boxShadow:
                                '0 14px 30px -12px rgba(29, 78, 216, 0.22), 0 1px 0 rgba(255,255,255,0.9) inset',
                            }}
                          >
                            <img
                              src={PILLAR_3D_ICONS[pillar.key]}
                              alt={`${pillar.title} 3D icon`}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        </div>

                        <h3 className="text-[17px] font-semibold tracking-tight">
                          {pillar.title}
                        </h3>
                        <p
                          className="mt-2 text-[13.5px] leading-relaxed"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {pillar.description}
                        </p>
                      </div>

                      <div
                        className="mt-5 flex flex-wrap gap-1.5 border-t pt-4"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        {pillar.focusTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border px-2 py-0.5 font-mono text-[10px]"
                            style={{
                              backgroundColor: 'var(--bg-soft)',
                              borderColor: 'var(--border)',
                              color: 'var(--fg-muted)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                  </ScrollParallax>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURED CASE STUDIES WITH COUNTING + GRAPH ANIMATIONS */}
          <section
            id="work"
            aria-labelledby="work-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal className="mx-auto max-w-2xl text-center">
                <h2
                  id="work-heading"
                  className="text-3xl leading-[1.1] sm:text-[2.85rem]"
                >
                  Featured work &amp; builds
                </h2>
                <p
                  className="mx-auto mt-3 max-w-[54ch] text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  Click any case study for the full Problem, build steps, and outcome.
                </p>

                <div
                  role="tablist"
                  aria-label="Filter case studies by category"
                  className="card-soft mt-8 inline-flex flex-wrap justify-center gap-1 rounded-full p-1"
                >
                  {CATEGORIES.map((category) => {
                    const isSelected = selectedCategory === category
                    return (
                      <button
                        key={category}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className="relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
                        style={{
                          color: isSelected ? 'var(--btn-primary-fg)' : 'var(--fg-muted)',
                        }}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="work-filter-pill"
                            className="absolute inset-0 -z-0 rounded-full"
                            style={{ backgroundColor: 'var(--btn-primary-bg)' }}
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    )
                  })}
                </div>
              </Reveal>

              <div className="mt-14 space-y-6">
                <AnimatePresence mode="wait">
                  {filteredStudies.map((study, idx) => {
                    const reversed = idx % 2 === 1
                    return (
                      <ScrollParallax
                        key={study.id}
                        yFrom={44}
                        yTo={-14}
                        scaleFrom={0.96}
                        opacityFrom={0.5}
                      >
                        <motion.article
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                          className="card-premium group grid grid-cols-1 items-stretch gap-6 rounded-2xl p-4 sm:p-5 lg:grid-cols-12 lg:gap-8"
                        >
                        <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                          <CaseStudyVisual study={study} index={idx} />
                        </div>

                        <div
                          className={`flex flex-col justify-center px-2 py-2 sm:px-5 lg:col-span-6 ${
                            reversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                              {study.index}
                            </span>
                            <span
                              className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                              style={{
                                backgroundColor: 'var(--bg-soft)',
                                borderColor: 'var(--border)',
                                color: 'var(--fg-muted)',
                              }}
                            >
                              {study.tag}
                            </span>
                          </div>

                          <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                            {study.title}
                          </h3>

                          <p
                            className="mt-3 max-w-[58ch] text-sm leading-relaxed sm:text-[15px]"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            <strong style={{ color: 'var(--fg)' }}>Problem:</strong> {study.problem}
                          </p>

                          <p
                            className="mt-2.5 max-w-[58ch] text-sm leading-relaxed sm:text-[15px]"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            <strong style={{ color: 'var(--accent)' }}>Result:</strong> {study.result}
                          </p>

                          <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveStudy(study)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                              style={{
                                backgroundColor: 'var(--btn-primary-bg)',
                                color: 'var(--btn-primary-fg)',
                              }}
                            >
                              <span>Read Full Breakdown</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>

                            {study.links?.[0] && (
                              <a
                                href={study.links[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:opacity-80"
                                style={{
                                  borderColor: 'var(--btn-secondary-border)',
                                  color: 'var(--fg)',
                                }}
                              >
                                <span>{study.links[0].label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.article>
                      </ScrollParallax>
                    )
                  })}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* APPROACH: SCROLL-ANIMATED MINDMAP */}
          <section
            id="approach"
            aria-labelledby="approach-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal className="mx-auto mb-12 max-w-2xl text-center">
                <h2
                  id="approach-heading"
                  className="text-3xl leading-[1.1] sm:text-[2.75rem]"
                >
                  How I run an SEO + GEO sprint
                </h2>
                <p
                  className="mx-auto mt-3 max-w-[52ch] text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  Scroll to map out the four connected stages from baseline audit to weekly
                  plain-English updates.
                </p>
              </Reveal>

              <ApproachMindmap />
            </div>
          </section>

          {/* EXPERIENCE: RICH TIMELINE WITH VISUAL FLOWS & ACHIEVEMENTS */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center">
                <h2 id="experience-heading" className="text-3xl sm:text-[2.75rem]">
                  Work history
                </h2>
                <p className="mt-2.5 text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                  {PORTFOLIO_CONFIG.experienceLevel}
                </p>
              </Reveal>

              <ExperienceSection />
            </div>
          </section>

          {/* STACK: 3D CLAY CHARACTERS HOLDING TOOLS (UPLOADED IMAGE 2 STYLE) */}
          <section
            id="stack"
            aria-labelledby="stack-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal className="mx-auto mb-12 max-w-2xl text-center">
                <h2 id="stack-heading" className="text-3xl leading-[1.1] sm:text-[2.75rem]">
                  Meet the stack crew
                </h2>
                <p
                  className="mx-auto mt-3 max-w-[56ch] text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  Four core teams of tools running daily lead enrichment, Zoho operations, AI
                  search audits, and rapid web builds.
                </p>
              </Reveal>

              <StackCharacters />

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                {PORTFOLIO_CONFIG.stackGroups.map((group, idx) => {
                  const Icon = STACK_GROUP_ICONS[group.category] ?? Layers
                  return (
                    <ScrollParallax
                      key={group.category}
                      className="h-full"
                      yFrom={28 + (idx % 2) * 18}
                      yTo={-12 - (idx % 2) * 8}
                      scaleFrom={0.96}
                      opacityFrom={0.5}
                    >
                      <Reveal delay={idx * 0.05} className="h-full">
                        <div className="card-soft h-full rounded-2xl p-6 hover:-translate-y-0.5">
                        <div className="flex items-center gap-3">
                          <span className="icon-well inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                            <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                          </span>
                          <div>
                            <h3 className="text-base font-semibold tracking-tight">
                              {group.category}
                            </h3>
                            <p className="text-xs" style={{ color: 'var(--fg-faint)' }}>
                              {group.description}
                            </p>
                          </div>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item.name}
                              className="inline-flex items-center gap-2 rounded-xl border py-1 pr-3 pl-1.5 font-mono text-[11.5px] leading-snug transition-colors hover:border-[var(--accent-border)]"
                              style={{
                                backgroundColor: 'var(--bg-elevated)',
                                borderColor: 'var(--border)',
                                color: 'var(--fg)',
                              }}
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-0.5 shadow-sm">
                                <img
                                  src={item.icon}
                                  alt=""
                                  aria-hidden="true"
                                  loading="lazy"
                                  className="h-full w-full object-contain"
                                />
                              </span>
                              <span>{item.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                    </ScrollParallax>
                  )
                })}
              </div>
            </div>
          </section>

          {/* SAMPLES: SYMMETRICAL ARCH FLYERS COLLAGE (MATCHES UPLOADED REFERENCE) */}
          <section
            id="samples"
            aria-labelledby="samples-heading"
            className="border-t py-20 sm:py-28"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <FlyersGallery />

              <Reveal className="mx-auto mt-10 max-w-3xl text-center lg:-mt-16">
                <span
                  className="inline-flex items-center rounded-full border px-4 py-1 text-xs font-medium shadow-[0_2px_10px_rgba(10,14,24,0.05)]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--fg-muted)',
                  }}
                >
                  Behind the Designs
                </span>

                <h2
                  id="samples-heading"
                  className="mt-5 text-3xl leading-[1.12] sm:text-[2.65rem]"
                >
                  Curious what else I&apos;ve created?
                </h2>

                <p
                  className="font-display mx-auto mt-3 max-w-[38ch] text-lg font-medium leading-snug tracking-tight sm:text-2xl"
                  style={{ color: 'var(--fg-faint)' }}
                >
                  &ldquo;SINCE WE CANNOT CHANGE REALITY, LET US CHANGE THE EYES WHICH SEE REALITY,&rdquo;
                </p>
              </Reveal>
            </div>
          </section>

          {/* ULTRA-MINIMALIST STYLISH CONTACT SECTION */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="border-t py-24 sm:py-32"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <h2
                  id="contact-heading"
                  className="text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-6xl"
                >
                  Let&apos;s talk.
                </h2>
                <p
                  className="mt-4 max-w-[52ch] text-base leading-relaxed sm:text-lg"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  Send your website URL and I&apos;ll reply with a direct 5-point SEO and GEO
                  teardown before we get on a call.
                </p>
              </Reveal>

              {/* Hairline editorial rows */}
              <Reveal delay={0.08} className="mt-12 border-t" style={{ borderColor: 'var(--border-strong)' }}>
                {/* Email Row */}
                <div
                  className="flex flex-col justify-between gap-3 border-b py-6 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                      Email
                    </span>
                    <a
                      href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                      className="font-display text-lg font-medium transition-colors hover:text-[var(--accent)] sm:text-2xl"
                    >
                      {PORTFOLIO_CONFIG.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PORTFOLIO_CONFIG.contact.email, 'email', 'Email')
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors"
                      style={{
                        borderColor:
                          copiedKey === 'email' ? 'var(--accent-border)' : 'var(--border-strong)',
                        color: copiedKey === 'email' ? 'var(--accent)' : 'var(--fg)',
                      }}
                    >
                      {copiedKey === 'email' ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                      aria-label="Send email"
                      className="icon-well inline-flex h-8 w-8 items-center justify-center rounded-full"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phone / WhatsApp Row */}
                <div
                  className="flex flex-col justify-between gap-3 border-b py-6 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                      Phone
                    </span>
                    <a
                      href={`tel:${PORTFOLIO_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                      className="font-display text-lg font-medium transition-colors hover:text-[var(--accent)] sm:text-2xl"
                    >
                      {PORTFOLIO_CONFIG.contact.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PORTFOLIO_CONFIG.contact.phone, 'phone', 'Phone')
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors"
                      style={{
                        borderColor:
                          copiedKey === 'phone' ? 'var(--accent-border)' : 'var(--border-strong)',
                        color: copiedKey === 'phone' ? 'var(--accent)' : 'var(--fg)',
                      }}
                    >
                      {copiedKey === 'phone' ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={PORTFOLIO_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--btn-primary-bg)',
                        color: 'var(--btn-primary-fg)',
                      }}
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* LinkedIn & Resume Row */}
                <div
                  className="flex flex-col justify-between gap-3 border-b py-6 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <span className="font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                      Links
                    </span>
                    <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
                      <a
                        href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={PORTFOLIO_CONFIG.contact.liveSiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
                      >
                        <span>orglinked.com</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={PORTFOLIO_CONFIG.contact.resumeUrl}
                        download={PORTFOLIO_CONFIG.contact.resumeFilename}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                        style={{ color: 'var(--accent)' }}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Resume PDF</span>
                      </a>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                    <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    Chennai, India
                  </span>
                </div>

                {/* Education Row */}
                <div
                  className="flex flex-col justify-between gap-2 border-b py-6 sm:flex-row sm:items-baseline"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                      Degree
                    </span>
                    <p className="text-sm font-medium sm:text-base">
                      {PORTFOLIO_CONFIG.education.degree} ({PORTFOLIO_CONFIG.education.year})
                    </p>
                  </div>
                  <p className="font-mono text-xs" style={{ color: 'var(--fg-faint)' }}>
                    {PORTFOLIO_CONFIG.workPreference}
                  </p>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer
          className="px-3 pb-3 sm:px-5 sm:pb-5"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <ScrollParallax yFrom={44} yTo={0} scaleFrom={0.95} opacityFrom={0.6} offset={['start 98%', 'end 98%']}>
          <div
            className="relative mx-auto max-w-[1480px] overflow-hidden rounded-3xl pt-8 sm:pt-10"
            style={{
              background:
                'radial-gradient(125% 115% at 96% 108%, rgba(147, 197, 253, 0.92) 0%, rgba(59, 130, 246, 0.85) 26%, rgba(29, 78, 216, 0.62) 50%, rgba(10, 14, 24, 0.96) 78%, #05070B 100%)',
              boxShadow: '0 24px 60px -24px rgba(10, 14, 24, 0.45)',
            }}
          >
            {/* Subtle top-left dark vignette matching reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(145deg, rgba(4, 6, 10, 0.94) 0%, rgba(4, 6, 10, 0.55) 38%, rgba(29, 78, 216, 0.08) 72%, rgba(255, 255, 255, 0.08) 100%)',
              }}
            />

            {/* Top footer links bar */}
            <div className="relative z-10 flex flex-col items-start justify-between gap-4 px-6 pb-4 sm:flex-row sm:items-center sm:px-10 sm:pb-6">
              <p className="font-mono text-xs text-white/70">
                © 2026 {PORTFOLIO_CONFIG.name}
              </p>
              <div className="flex items-center gap-6 font-mono text-xs text-white/85">
                <a
                  href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => scrollToHref('#top')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Back to top ↑
                </button>
              </div>
            </div>

            {/* Full-width edge-to-edge giant half-cropped wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-10 w-full select-none overflow-hidden px-0 pt-6 text-center sm:pt-10"
            >
              <p
                className="font-display mx-auto w-full translate-y-[34%] whitespace-nowrap font-bold leading-[0.74] tracking-[-0.04em]"
                style={{
                  fontSize: 'clamp(3.35rem, 15.8vw, 17.5rem)',
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(219,234,254,0.28) 48%, rgba(255,255,255,0.58) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'blur(0.75px)',
                }}
              >
                {PORTFOLIO_CONFIG.name}
              </p>
            </div>
          </div>
          </ScrollParallax>
        </footer>

        <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  )
}

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_CONFIG } from '../data/portfolio'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: string
  onNavigate: (href: string) => void
}

/**
 * Minimal floating pill navbar with NO logo and NO name on the left.
 */
export function Navbar({ theme, onToggleTheme, activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      setMobileOpen(false)
      onNavigate(href)
    }
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-3.5 pb-2 sm:px-6">
      {/* Subtle top scroll-progress hairline */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          background: 'linear-gradient(90deg, #0A0A0A 0%, #1D4ED8 60%, #60A5FA 100%)',
        }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px]"
        aria-hidden="true"
      />

      <div className="floating-nav mx-auto flex h-13 max-w-fit items-center justify-between gap-2 rounded-full px-2.5 sm:gap-3 sm:px-3">
        {/* Desktop centered nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 md:flex">
          {PORTFOLIO_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Divider on desktop */}
        <span
          aria-hidden="true"
          className="hidden h-5 w-px md:block"
          style={{ backgroundColor: 'var(--border-strong)' }}
        />

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border md:hidden"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
            color: 'var(--fg)',
          }}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
              color: 'var(--fg-muted)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href={PORTFOLIO_CONFIG.contact.resumeUrl}
            download={PORTFOLIO_CONFIG.contact.resumeFilename}
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium whitespace-nowrap transition-transform hover:-translate-y-0.5 sm:px-4"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-fg)',
            }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="floating-nav mx-auto mt-2 max-w-sm overflow-hidden rounded-2xl p-2 md:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {PORTFOLIO_CONFIG.navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="rounded-xl px-3 py-2 text-center text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--fg-muted)',
                    }}
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

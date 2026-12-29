import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { type FlyerItem, PORTFOLIO_CONFIG } from '../data/portfolio'

function FlyerTile({
  flyer,
  aspectClass,
  delay = 0,
  onSelect,
}: {
  flyer: FlyerItem
  aspectClass: string
  delay?: number
  onSelect: (item: FlyerItem) => void
}) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(flyer)}
      aria-label={`Preview flyer: ${flyer.title}`}
      initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-16px_rgba(29,78,216,0.34)] ${aspectClass}`}
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderColor: 'var(--border)',
      }}
    >
      <img
        src={flyer.src}
        alt={flyer.title}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-3 py-2.5 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(to top, rgba(7,10,18,0.88) 0%, rgba(7,10,18,0.45) 60%, transparent 100%)',
        }}
      >
        <p className="truncate text-xs font-semibold text-white">{flyer.title}</p>
        <p className="font-mono text-[10px] text-blue-200">{flyer.category}</p>
      </div>
    </motion.button>
  )
}

/**
 * Symmetrical 8-column rising arch collage displaying all 12 real flyers
 * (inspired by the uploaded staggered photo arch reference).
 */
export function FlyersGallery() {
  const flyers = PORTFOLIO_CONFIG.flyers
  const [lightboxItem, setLightboxItem] = useState<FlyerItem | null>(null)
  const total = flyers.length
  const galleryRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start 95%', 'end 15%'],
  })
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })
  // Differential vertical parallax across the symmetrical arch columns
  const outerColY = useTransform(smoothScroll, [0, 1], [54, -36])
  const midOuterColY = useTransform(smoothScroll, [0, 1], [36, -24])
  const midInnerColY = useTransform(smoothScroll, [0, 1], [20, -12])
  const centerColY = useTransform(smoothScroll, [0, 1], [8, -4])

  useEffect(() => {
    if (!lightboxItem) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null)
      if (e.key === 'ArrowRight') {
        const idx = flyers.findIndex((f) => f.id === lightboxItem.id)
        setLightboxItem(flyers[(idx + 1) % total])
      }
      if (e.key === 'ArrowLeft') {
        const idx = flyers.findIndex((f) => f.id === lightboxItem.id)
        setLightboxItem(flyers[(idx - 1 + total) % total])
      }
    }
    document.addEventListener('keydown', handleKey)
    document.documentElement.classList.add('lenis-stopped')
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.documentElement.classList.remove('lenis-stopped')
    }
  }, [lightboxItem, flyers, total])

  return (
    <div ref={galleryRef}>
      {/* Desktop: Symmetrical 8-column staggered arch collage (2+2+1+1+1+1+2+2 = 12 flyers) */}
      <div className="mx-auto hidden max-w-[1340px] grid-cols-8 items-start gap-3 lg:grid xl:gap-4">
        {/* Col 1 */}
        <motion.div
          style={prefersReduced ? undefined : { y: outerColY }}
          className="space-y-3 pt-14 xl:space-y-4"
        >
          <FlyerTile flyer={flyers[0]} aspectClass="aspect-[3/4]" delay={0.04} onSelect={setLightboxItem} />
          <FlyerTile flyer={flyers[1]} aspectClass="aspect-[3/4]" delay={0.1} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 2 */}
        <motion.div
          style={prefersReduced ? undefined : { y: midOuterColY }}
          className="space-y-3 pt-7 xl:space-y-4"
        >
          <FlyerTile flyer={flyers[2]} aspectClass="aspect-[3/4]" delay={0.06} onSelect={setLightboxItem} />
          <FlyerTile flyer={flyers[3]} aspectClass="aspect-[3/4]" delay={0.12} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 3 (tall) */}
        <motion.div style={prefersReduced ? undefined : { y: midInnerColY }} className="pt-12">
          <FlyerTile flyer={flyers[4]} aspectClass="aspect-[2.7/4]" delay={0.08} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 4 (center-left hero tallest, raised) */}
        <motion.div style={prefersReduced ? undefined : { y: centerColY }} className="pt-2">
          <FlyerTile flyer={flyers[5]} aspectClass="aspect-[2.6/4]" delay={0.02} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 5 (center-right hero tallest, raised) */}
        <motion.div style={prefersReduced ? undefined : { y: centerColY }} className="pt-2">
          <FlyerTile flyer={flyers[6]} aspectClass="aspect-[2.6/4]" delay={0.04} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 6 (tall) */}
        <motion.div style={prefersReduced ? undefined : { y: midInnerColY }} className="pt-12">
          <FlyerTile flyer={flyers[7]} aspectClass="aspect-[2.7/4]" delay={0.08} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 7 */}
        <motion.div
          style={prefersReduced ? undefined : { y: midOuterColY }}
          className="space-y-3 pt-7 xl:space-y-4"
        >
          <FlyerTile flyer={flyers[8]} aspectClass="aspect-[3/4]" delay={0.06} onSelect={setLightboxItem} />
          <FlyerTile flyer={flyers[9]} aspectClass="aspect-[3/4]" delay={0.12} onSelect={setLightboxItem} />
        </motion.div>

        {/* Col 8 */}
        <motion.div
          style={prefersReduced ? undefined : { y: outerColY }}
          className="space-y-3 pt-14 xl:space-y-4"
        >
          <FlyerTile flyer={flyers[10]} aspectClass="aspect-[3/4]" delay={0.04} onSelect={setLightboxItem} />
          <FlyerTile flyer={flyers[11]} aspectClass="aspect-[3/4]" delay={0.1} onSelect={setLightboxItem} />
        </motion.div>
      </div>

      {/* Tablet / Mobile: Crisp staggered 3-column grid (2-column on very narrow phones) */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
        {flyers.map((flyer, idx) => (
          <div key={flyer.id} className={idx % 3 === 1 ? 'sm:-translate-y-4' : ''}>
            <FlyerTile
              flyer={flyer}
              aspectClass="aspect-[3/4]"
              delay={Math.min(idx * 0.03, 0.2)}
              onSelect={setLightboxItem}
            />
          </div>
        ))}
      </div>

      {/* Full-Resolution Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Flyer preview: ${lightboxItem.title}`}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="absolute inset-0 bg-[#04060C]/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="card-premium relative z-10 max-h-[90vh] max-w-lg overflow-hidden rounded-2xl p-3"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close flyer preview"
                className="icon-well absolute top-5 right-5 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
              <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
                <div>
                  <p className="text-sm font-semibold">{lightboxItem.title}</p>
                  <p className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                    {lightboxItem.category}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = flyers.findIndex((f) => f.id === lightboxItem.id)
                      setLightboxItem(flyers[(idx - 1 + total) % total])
                    }}
                    aria-label="Previous flyer"
                    className="icon-well inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = flyers.findIndex((f) => f.id === lightboxItem.id)
                      setLightboxItem(flyers[(idx + 1) % total])
                    }}
                    aria-label="Next flyer"
                    className="icon-well inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface IntroVideoOverlayProps {
  open: boolean
  onComplete: () => void
}

/**
 * Full-screen monochrome intro preloader playing /harish-intro.mp4
 * with sound before revealing the portfolio hero.
 */
export function IntroVideoOverlay({ open, onComplete }: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let unlockHandler: (() => void) | null = null
    const video = videoRef.current
    if (video) {
      video.currentTime = 0
      video.muted = false
      const playPromise = video.play()
      if (playPromise) {
        playPromise.catch(() => {
          // If the browser blocks unmuted autoplay on initial load, start muted
          // and unmute immediately on the first user interaction.
          video.muted = true
          video.play().catch(() => onComplete())

          unlockHandler = () => {
            if (videoRef.current) {
              videoRef.current.muted = false
              videoRef.current.play().catch(() => {})
            }
            if (unlockHandler) {
              window.removeEventListener('pointerdown', unlockHandler)
              window.removeEventListener('keydown', unlockHandler)
              unlockHandler = null
            }
          }
          window.addEventListener('pointerdown', unlockHandler, { once: true })
          window.addEventListener('keydown', unlockHandler, { once: true })
        })
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow
      if (unlockHandler) {
        window.removeEventListener('pointerdown', unlockHandler)
        window.removeEventListener('keydown', unlockHandler)
      }
    }
  }, [open, onComplete])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Harish Kumar R intro video"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        >
          <video
            ref={videoRef}
            src="./harish-intro.mp4"
            autoPlay
            playsInline
            preload="auto"
            onEnded={onComplete}
            onError={onComplete}
            onTimeUpdate={(e) => {
              const v = e.currentTarget
              if (v.duration > 0) {
                setProgress(Math.min(1, v.currentTime / v.duration))
              }
            }}
            className="h-full w-full object-contain select-none"
          />

          {/* Subtle bottom progress hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-0 bottom-0 left-0 h-[3px] bg-black/10"
          >
            <div
              className="h-full bg-black transition-[width] duration-75 ease-linear"
              style={{ width: `${Math.round(progress * 1000) / 10}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

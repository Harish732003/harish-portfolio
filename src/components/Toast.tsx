import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface ToastProps {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed right-5 bottom-5 z-[80]"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium shadow-xl"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--accent-border)',
              color: 'var(--fg)',
            }}
          >
            <Check className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

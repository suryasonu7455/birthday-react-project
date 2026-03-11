import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiHeart, HiX } from 'react-icons/hi'

export default function SecretHeartModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg rounded-[2rem] bg-white/80 backdrop-blur-xl border border-rose-200/70 shadow-2xl shadow-rose-300/20 overflow-hidden"
            initial={{ scale: 0.92, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-50/70 via-white/40 to-purple-50/70 pointer-events-none" />
            <div className="relative p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-200/70">
                    <HiHeart className="w-6 h-6 text-rose-500" />
                  </span>
                  <div>
                    <p className="font-display text-xl sm:text-2xl text-rose-800/90">A secret for you</p>
                    <p className="text-sm text-rose-600/70">Just between us.</p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-2xl bg-white/60 hover:bg-white/80 border border-rose-200/60 text-rose-600 transition-colors"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Close"
                >
                  <HiX className="w-6 h-6" />
                </motion.button>
              </div>

              <div className="mt-6 rounded-3xl bg-white/70 border border-rose-100/70 p-5 sm:p-6">
                <p className="font-body text-base sm:text-lg leading-relaxed text-rose-800/90">
                  Ishaaaa, you make ordinary moments feel beautiful.
                </p>
              </div>

              <motion.div
                className="mt-7 flex justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                <motion.span
                  className="text-3xl"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6 }}
                >
                  ❤️
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


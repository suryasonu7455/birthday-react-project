import { motion, AnimatePresence } from 'framer-motion'

export default function EndingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-300/35 via-fuchsia-200/25 to-purple-300/35" />
          <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" />

          <motion.div
            className="relative w-full max-w-3xl rounded-[2.5rem] bg-white/70 backdrop-blur-2xl border border-white/40 shadow-2xl shadow-rose-300/25 p-10 sm:p-14 text-center"
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.98, y: 10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_80%_55%_at_50%_30%,rgba(255,255,255,0.75),transparent_70%)] pointer-events-none" />

            <motion.p
              className="relative font-display text-3xl sm:text-5xl text-rose-800/95 leading-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Happy Birthday Ishaaaa{' '}
              <motion.span
                className="inline-block"
                animate={{ scale: [1, 1.16, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6 }}
              >
                ❤️
              </motion.span>
              <br />
              Thank you for being part of my life.
            </motion.p>

            <motion.p
              className="relative mt-8 text-rose-700/80 font-body text-base sm:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              Made with love by Suryakanta
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


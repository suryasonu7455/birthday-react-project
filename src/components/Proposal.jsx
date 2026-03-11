import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { HiHeart } from 'react-icons/hi'

function triggerConfetti() {
  const count = 300
  const defaults = { origin: { y: 0.6 }, zIndex: 9999 }
  function fire(particleRatio, opts) {
    confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) })
  }
  fire(0.25, { spread: 26, startVelocity: 55 })
  fire(0.2, { spread: 60 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1, { spread: 120, startVelocity: 45 })
  setTimeout(() => {
    fire(0.2, { spread: 100, colors: ['#f43f5e', '#ec4899', '#f472b6', '#fbcfe8'] })
  }, 200)
}

export default function Proposal({ onComplete }) {
  const [answered, setAnswered] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [burstKey, setBurstKey] = useState(0)

  const burstParticles = useMemo(() => {
    if (!celebrate) return []
    const n = 22
    return Array.from({ length: n }).map((_, i) => {
      const angle = (i / n) * Math.PI * 2
      const radius = 120 + (i % 5) * 22
      return {
        id: `${burstKey}-${i}`,
        dx: Math.cos(angle) * radius,
        dy: Math.sin(angle) * radius * 0.7,
        size: 18 + (i % 4) * 6,
        delay: i * 0.01,
      }
    })
  }, [celebrate, burstKey])

  useEffect(() => {
    if (!celebrate) return
    const t = window.setTimeout(() => setCelebrate(false), 1200)
    return () => window.clearTimeout(t)
  }, [celebrate])

  const handleYes = () => {
    setAnswered(true)
    triggerConfetti()
    setCelebrate(true)
    setBurstKey((k) => k + 1)
  }

  useEffect(() => {
    if (!answered) return
    const t = window.setTimeout(() => onComplete?.(), 2600)
    return () => window.clearTimeout(t)
  }, [answered, onComplete])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 overflow-hidden bg-gradient-to-b from-romantic-pink/30 via-rose-50/50 to-romantic-purple/20">
      {/* Romantic glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(251,207,232,0.4),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-rose-200/20 to-transparent pointer-events-none" />
      <AnimatePresence>
        {celebrate && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(244,63,94,0.22),transparent_55%)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.p
          className="font-display text-2xl sm:text-3xl md:text-4xl text-rose-800/95 leading-tight font-medium"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ishaaaa, will you stay in my life forever?
        </motion.p>

        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="buttons"
              className="mt-12 flex flex-wrap items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <motion.button
                onClick={handleYes}
                className="px-8 py-4 rounded-2xl bg-rose-500 text-white font-medium shadow-lg shadow-rose-300/50 hover:shadow-xl hover:shadow-rose-400/50 flex items-center gap-2 transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <HiHeart className="w-5 h-5" />
                Yes ❤️
              </motion.button>
              <motion.button
                onClick={handleYes}
                className="px-8 py-4 rounded-2xl bg-white/90 backdrop-blur border border-rose-200 text-rose-700 font-medium shadow-lg shadow-rose-100/50 hover:shadow-xl flex items-center gap-2 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <HiHeart className="w-5 h-5 text-rose-500" />
                Always ❤️
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              className="mt-12 p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-rose-100 shadow-xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <p className="font-display text-xl sm:text-2xl text-rose-700">
                You just made me the happiest person alive.
              </p>
              <motion.div
                className="mt-6 flex justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-3xl"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.15 }}
                  >
                    ❤️
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Heart particle explosion */}
      <AnimatePresence>
        {celebrate && (
          <motion.div
            className="absolute left-1/2 top-1/2 pointer-events-none"
            style={{ transform: 'translate(-50%, -50%)' }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {burstParticles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute text-rose-400/80"
                style={{
                  left: 0,
                  top: 0,
                  fontSize: p.size,
                  textShadow: '0 0 18px rgba(244,63,94,0.25)',
                }}
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.4, 1.05, 0.9],
                  x: [0, p.dx],
                  y: [0, p.dy],
                  rotate: [0, (p.dx > 0 ? 18 : -18)],
                }}
                transition={{ duration: 1.05, ease: 'easeOut', delay: p.delay }}
              >
                ❤️
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating hearts when answered */}
      <AnimatePresence>
        {answered && (
          <>
            {[...Array(12)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl pointer-events-none"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.9, 0.9],
                  scale: [0, 1.2, 1],
                }}
                transition={{ duration: 1.5, delay: i * 0.1 }}
              >
                ❤️
              </motion.span>
            ))}
          </>
        )}
      </AnimatePresence>
    </section>
  )
}

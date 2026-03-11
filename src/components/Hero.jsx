import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'

export default function Hero({ onOpen }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-romantic-pink/30 via-romantic-white to-romantic-lavender/20">
      {/* Soft gradient orbs */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-romantic-purple/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '-2s' }} />

      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-rose-700/90 tracking-tight"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Happy Birthday Ishaaaa{' '}
          <motion.span
            className="inline-block text-rose-500"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.5 }}
          >
            ❤️
          </motion.span>
        </motion.p>
        <motion.p
          className="mt-6 text-lg sm:text-xl text-rose-600/80 font-body font-light max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          I made something special just for you...
        </motion.p>
        <motion.button
          onClick={onOpen}
          className="mt-10 px-8 py-4 rounded-2xl bg-white/80 backdrop-blur-md border border-rose-200/60 text-rose-700 font-medium shadow-lg shadow-rose-200/40 hover:shadow-xl hover:shadow-rose-300/40 hover:bg-white/90 transition-all duration-300 flex items-center gap-2 mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <HiHeart className="w-5 h-5 text-rose-500" />
          Open Your Surprise
        </motion.button>
      </motion.div>

      {/* Subtle floating hearts in bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-rose-300/40 text-2xl"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          >
            ❤️
          </motion.span>
        ))}
      </div>
    </section>
  )
}

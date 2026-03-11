import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX } from 'react-icons/hi'

// Placeholder images - replace with your own URLs or import from /assets
const placeholderImages = [
  'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=400&fit=crop',
]

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <section className="py-24 sm:py-32 px-6 bg-gradient-to-b from-romantic-pink/10 to-romantic-purple/10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display text-3xl sm:text-4xl text-center text-rose-800/90 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Moments
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholderImages.map((src, i) => (
            <motion.div
              key={i}
              className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              onClick={() => setLightboxIndex(i)}
            >
              <motion.img
                src={src}
                alt={`Memory ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.button
              className="absolute top-6 right-6 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors z-10"
              onClick={() => setLightboxIndex(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <HiX className="w-6 h-6" />
            </motion.button>
            <motion.img
              src={placeholderImages[lightboxIndex]}
              alt="Enlarged"
              className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

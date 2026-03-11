import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'
import SecretHeartModal from './SecretHeartModal'

export default function SecretHeartButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-[105] w-14 h-14 rounded-full bg-white/90 backdrop-blur-md border border-rose-200 shadow-lg shadow-rose-200/40 flex items-center justify-center text-rose-600 hover:bg-white hover:shadow-xl transition-all"
        whileHover={{ scale: 1.08, rotate: -4 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open secret message"
      >
        <motion.span
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.3, repeat: Infinity, repeatDelay: 0.6 }}
        >
          <HiHeart className="w-7 h-7 text-rose-500" />
        </motion.span>
      </motion.button>

      <SecretHeartModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}


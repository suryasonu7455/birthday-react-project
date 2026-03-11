import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-rose-900/10 border-t border-rose-200/40">
      <motion.p
        className="text-center font-body text-rose-600/90 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Made with <HiHeart className="inline-block w-5 h-5 text-rose-500 mx-0.5" /> by Suryakanta
      </motion.p>
    </footer>
  )
}

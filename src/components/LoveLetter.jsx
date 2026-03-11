import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const fullText = `Ishaaaa, from the moment you came into my life, everything started to feel a little brighter. You have a way of making ordinary moments feel magical. Today, on your birthday, I want you to know how much you mean to me. You are kind, you are strong, and you are beautiful—inside and out. I hope this year brings you all the happiness you deserve. Thank you for being you. With all my love, forever.`

export default function LoveLetter() {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayedText(fullText.slice(0, i))
        i++
      } else {
        setIsComplete(true)
        clearInterval(timer)
      }
    }, 35)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 sm:py-32 px-6 bg-gradient-to-b from-romantic-purple/10 to-romantic-pink/20">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          className="font-display text-3xl sm:text-4xl text-center text-rose-800/90 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          A Letter For You
        </motion.h2>
        <motion.div
          className="relative rounded-3xl p-8 sm:p-10 bg-white/80 backdrop-blur-md border border-rose-100 shadow-xl shadow-rose-100/50"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute top-6 left-6 text-rose-300 text-4xl">"</div>
          <p className="font-body text-rose-700/90 text-lg leading-relaxed pt-4 min-h-[280px]">
            {displayedText}
            {!isComplete && (
              <motion.span
                className="inline-block w-0.5 h-5 bg-rose-400 ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            )}
          </p>
          <div className="absolute bottom-6 right-6 text-rose-300 text-4xl rotate-180">"</div>
        </motion.div>
      </div>
    </section>
  )
}

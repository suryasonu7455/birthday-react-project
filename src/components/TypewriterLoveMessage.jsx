import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'

const MESSAGE = `I never realized when your smile became so special to me.
Some people enter life quietly,
but somehow they change everything.`

function useTypewriter(text, { speed = 26, startDelay = 500 } = {}) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    let t1 = null
    let t2 = null

    t1 = window.setTimeout(() => {
      t2 = window.setInterval(() => {
        i += 1
        setShown(text.slice(0, i))
        if (i >= text.length) {
          window.clearInterval(t2)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      if (t1) window.clearTimeout(t1)
      if (t2) window.clearInterval(t2)
    }
  }, [text, speed, startDelay])

  return { shown, done }
}

export default function TypewriterLoveMessage() {
  const text = useMemo(() => MESSAGE, [])
  const { shown, done } = useTypewriter(text, { speed: 24, startDelay: 350 })

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-rose-50/40 to-white/0 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          className="rounded-[2rem] bg-white/70 backdrop-blur-xl border border-rose-200/60 shadow-xl shadow-rose-200/30 overflow-hidden"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="p-8 sm:p-10">
            <div className="flex items-center justify-center gap-3 text-rose-700/90">
              <HiHeart className="w-6 h-6 text-rose-500" />
              <h2 className="font-display text-2xl sm:text-3xl">A little message for you</h2>
              <HiHeart className="w-6 h-6 text-rose-500" />
            </div>

            <div className="mt-8 rounded-3xl bg-gradient-to-br from-rose-50/70 to-purple-50/60 border border-rose-100/60 p-6 sm:p-8">
              <p className="font-body text-base sm:text-lg leading-relaxed text-rose-800/90 whitespace-pre-line">
                {shown}
                <span className="inline-block w-[0.6ch]">
                  <motion.span
                    className="inline-block align-baseline text-rose-500/80"
                    animate={{ opacity: done ? 0 : [0, 1, 0] }}
                    transition={{ duration: 0.9, repeat: done ? 0 : Infinity }}
                  >
                    |
                  </motion.span>
                </span>
              </p>
            </div>

            <motion.p
              className="mt-8 text-center text-rose-600/80 font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: done ? 1 : 0 }}
              transition={{ duration: 0.6 }}
            >
              Some feelings don’t need big words… just a heart that means it.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


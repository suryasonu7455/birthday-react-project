import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiHeart, HiSparkles } from 'react-icons/hi'

gsap.registerPlugin(ScrollTrigger)

const reasons = [
  'Your smile lights up my world',
  'The way you care makes every day better',
  'You make me want to be a better person',
  'Your laugh is my favorite sound',
  'You see the good in everything',
  'Being with you feels like home',
]

export default function Reasons() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            delay: i * 0.1,
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 px-6 bg-white/60">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="flex items-center justify-center gap-2 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <HiSparkles className="w-8 h-8 text-rose-400" />
          <h2 className="font-display text-3xl sm:text-4xl text-rose-800/90">
            Reasons I Like You
          </h2>
          <HiSparkles className="w-8 h-8 text-rose-400" />
        </motion.div>
        <div className="space-y-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group flex items-center gap-4 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-rose-100 shadow-md shadow-rose-100/50 hover:shadow-lg hover:shadow-rose-200/40 hover:border-rose-200/60 transition-all duration-300"
              whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -15px rgba(244, 63, 94, 0.2)' }}
            >
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 group-hover:bg-rose-200/80 transition-colors">
                <HiHeart className="w-5 h-5" />
              </span>
              <p className="font-body text-rose-700/90 text-lg">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

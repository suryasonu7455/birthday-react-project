import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiHeart, HiLightningBolt, HiStar } from 'react-icons/hi'

gsap.registerPlugin(ScrollTrigger)

const memories = [
  {
    title: 'First smile',
    description: 'The day your smile made everything else disappear.',
    icon: HiStar,
    gradient: 'from-rose-200 to-rose-400',
  },
  {
    title: 'Our little adventures',
    description: 'Every small moment with you feels like an adventure.',
    icon: HiLightningBolt,
    gradient: 'from-purple-200 to-purple-400',
  },
  {
    title: 'You & me',
    description: 'Building memories that I never want to forget.',
    icon: HiHeart,
    gradient: 'from-pink-200 to-pink-400',
  },
]

export default function Memories() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            delay: i * 0.15,
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 px-6 bg-white/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-display text-3xl sm:text-4xl text-center text-rose-800/90 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Memories
        </motion.h2>
        <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
          {memories.map((mem, i) => (
            <motion.div
              key={mem.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group relative rounded-3xl p-8 bg-white/80 backdrop-blur-md border border-rose-100 shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/40 transition-all duration-500 hover:-translate-y-2 hover:border-rose-200/60"
              whileHover={{ scale: 1.02 }}
            >
              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${mem.gradient} text-white mb-4`}>
                <mem.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-rose-800 mb-2">{mem.title}</h3>
              <p className="text-rose-600/80 text-sm leading-relaxed">{mem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

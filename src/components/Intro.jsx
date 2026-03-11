import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Intro() {
  const textRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
        }
      )
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="relative py-24 sm:py-32 px-6 bg-gradient-to-b from-romantic-lavender/10 to-romantic-pink/10">
      <div className="max-w-3xl mx-auto text-center">
        <div ref={lineRef} className="h-px w-24 bg-rose-300/60 mx-auto mb-12 origin-left" />
        <p
          ref={textRef}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-rose-800/90 leading-relaxed font-light italic"
        >
          Sometimes one person enters your life and everything changes.
        </p>
      </div>
    </section>
  )
}

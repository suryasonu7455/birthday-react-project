import { motion } from 'framer-motion'

const hearts = Array.from({ length: 14 }).map((_, i) => ({
  id: `h-${i}`,
  left: `${Math.round(5 + (i * 90) / 13)}%`,
  top: `${(i * 37) % 100}%`,
  size: 14 + (i % 5) * 6,
  duration: 9 + (i % 6) * 1.2,
  delay: (i % 7) * 0.6,
  opacity: 0.12 + (i % 4) * 0.04,
}))

const particles = Array.from({ length: 26 }).map((_, i) => ({
  id: `p-${i}`,
  left: `${Math.round(Math.random() * 100)}%`,
  top: `${Math.round(Math.random() * 100)}%`,
  size: 2 + (i % 4),
  duration: 8 + (i % 9) * 1.1,
  delay: (i % 8) * 0.4,
  opacity: 0.08 + (i % 5) * 0.03,
}))

export default function FloatingBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-200/25 via-fuchsia-100/15 to-purple-200/25" />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            filter: 'blur(0.2px)',
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [p.opacity * 0.7, p.opacity * 1.4, p.opacity * 0.7],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}

      {hearts.map((h, idx) => (
        <motion.span
          key={h.id}
          className="absolute text-rose-400"
          style={{
            left: h.left,
            top: h.top,
            fontSize: h.size,
            opacity: h.opacity,
            textShadow: '0 0 18px rgba(244,63,94,0.25)',
          }}
          animate={{
            y: [0, -26, 0],
            x: [0, idx % 2 === 0 ? 10 : -10, 0],
            rotate: [0, idx % 2 === 0 ? 10 : -10, 0],
            opacity: [h.opacity * 0.8, h.opacity * 1.6, h.opacity * 0.8],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: h.delay,
          }}
        >
          ❤️
        </motion.span>
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_35%,transparent_0%,rgba(255,255,255,0.0)_45%,rgba(244,63,94,0.06)_70%,rgba(88,28,135,0.08)_100%)]" />
    </div>
  )
}

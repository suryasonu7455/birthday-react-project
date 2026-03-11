import { useState, useCallback, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const HEART_COUNT = 22
const THROTTLE_MS = 70

export default function HeartCursor() {
  const [hearts, setHearts] = useState([])
  const idRef = useRef(0)
  const lastRef = useRef(0)

  const addHeart = useCallback((x, y) => {
    const now = Date.now()
    if (now - lastRef.current < THROTTLE_MS) return
    lastRef.current = now
    const baseId = ++idRef.current
    const batch = Array.from({ length: 2 }).map((_, i) => {
      const id = `${baseId}-${i}`
      const jitter = 10 + i * 6
      return {
        id,
        x: x + (Math.random() * jitter - jitter / 2),
        y: y + (Math.random() * jitter - jitter / 2),
        size: 14 + Math.round(Math.random() * 10),
        driftX: (Math.random() - 0.5) * 18,
        driftY: -(14 + Math.random() * 18),
        rotate: (Math.random() - 0.5) * 20,
      }
    })

    setHearts((prev) => [...prev.slice(-HEART_COUNT), ...batch])
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)))
    }, 950)
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => addHeart(e.clientX, e.clientY)
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [addHeart])

  return (
    <>
      {hearts.map(({ id, x, y, size, driftX, driftY, rotate }) => (
        <motion.span
          key={id}
          className="fixed pointer-events-none z-[9999] select-none"
          style={{
            left: x,
            top: y,
            transform: 'translate(-50%, -50%)',
            fontSize: size,
            color: 'rgba(244, 63, 94, 0.75)',
            textShadow: '0 0 10px rgba(244,63,94,0.35), 0 0 22px rgba(236,72,153,0.18)',
            filter: 'drop-shadow(0 10px 20px rgba(244,63,94,0.08))',
          }}
          initial={{ opacity: 0.9, scale: 0.45, x: 0, y: 0, rotate: 0 }}
          animate={{ opacity: 0, scale: 1.25, x: driftX, y: driftY, rotate }}
          transition={{ duration: 0.95, ease: 'easeOut' }}
        >
          ❤️
        </motion.span>
      ))}
    </>
  )
}

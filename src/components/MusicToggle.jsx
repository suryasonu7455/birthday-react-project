import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { IoMusicalNotes, IoMusicalNotesOutline } from 'react-icons/io5'

// Optional: use a royalty-free romantic track URL. Replace with your own or remove for no audio.
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false))
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop />
      <motion.button
        type="button"
        onClick={() => setIsPlaying(!isPlaying)}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-white/90 backdrop-blur-md border border-rose-200 shadow-lg shadow-rose-200/40 flex items-center justify-center text-rose-600 hover:bg-white hover:shadow-xl transition-all"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      >
        {isPlaying ? (
          <IoMusicalNotes className="w-6 h-6" />
        ) : (
          <IoMusicalNotesOutline className="w-6 h-6" />
        )}
      </motion.button>
    </>
  )
}

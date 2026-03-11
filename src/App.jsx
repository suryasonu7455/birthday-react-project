import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { Hero, Intro, Reasons, LoveLetter, Proposal, Footer } from './components'
import HeartCursor from './components/HeartCursor'
import MusicToggle from './components/MusicToggle'
import FloatingBackground from './components/FloatingBackground'
import TypewriterLoveMessage from './components/TypewriterLoveMessage'
import SecretHeartButton from './components/SecretHeartButton'
import EndingScreen from './components/EndingScreen'

function App() {
  const [showContent, setShowContent] = useState(false)
  const [showEnding, setShowEnding] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  const handleOpenSurprise = () => {
    setShowContent(true)
    setTimeout(() => {
      lenisRef.current?.scrollTo('#intro', { offset: 0 })
    }, 100)
  }

  return (
    <>
      <FloatingBackground />
      <HeartCursor />
      <MusicToggle />
      <SecretHeartButton />
      <EndingScreen show={showEnding} />

      <Hero onOpen={handleOpenSurprise} />

      {showContent && (
        <>
          <div id="intro">
            <Intro />
          </div>
          <TypewriterLoveMessage />
          <Reasons />
          <LoveLetter />
          <Proposal onComplete={() => setShowEnding(true)} />
          <Footer />
        </>
      )}
    </>
  )
}

export default App

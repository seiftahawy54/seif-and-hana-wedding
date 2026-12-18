import { useEffect, useRef, useState } from 'react'
import Intro from './components/Intro'
import Invitation from './components/Invitation'
import { createMusic, detectMusicFile } from './music'

export default function App() {
  const [stage, setStage] = useState('intro') // intro | opening | reveal | open
  const [playing, setPlaying] = useState(false)
  const music = useRef(null)
  const playingRef = useRef(false)
  const userPaused = useRef(false)

  const setPlayingBoth = (v) => {
    playingRef.current = v
    setPlaying(v)
  }

  const startMusic = () => {
    if (playingRef.current) return
    if (!music.current) music.current = createMusic(true)
    music.current
      .play()
      .then(() => setPlayingBoth(true))
      .catch(() => setPlayingBoth(false))
  }

  useEffect(() => {
    music.current = createMusic(true)
    startMusic()
    detectMusicFile().then((ok) => {
      if (!ok && !playingRef.current) music.current = createMusic(false)
    })

    const gestures = ['pointerup', 'touchend', 'keydown', 'click']
    const onGesture = (e) => {
      if (e.target.closest?.('.music-toggle')) return
      if (!userPaused.current) startMusic()
    }
    gestures.forEach((g) => window.addEventListener(g, onGesture, true))

    const onVisible = () => {
      if (document.visibilityState === 'visible' && playingRef.current && !userPaused.current) {
        music.current?.play().catch(() => setPlayingBoth(false))
      }
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      music.current?.pause()
      gestures.forEach((g) => window.removeEventListener(g, onGesture, true))
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight
        root.style.setProperty('--scroll', window.scrollY)
        root.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Vertical embossed Basmala envelope parts with warm golden light
  const handleOpen = (byUser) => {
    if (byUser && !userPaused.current) startMusic()
    setStage('opening')
    setTimeout(() => setStage('reveal'), 650)
    setTimeout(() => setStage('open'), 1750)
  }

  const toggleMusic = () => {
    if (playingRef.current) {
      userPaused.current = true
      music.current.pause()
      setPlayingBoth(false)
    } else {
      userPaused.current = false
      startMusic()
    }
  }

  return (
    <>
      {(stage === 'reveal' || stage === 'open') && <div className="progress-bar" aria-hidden="true" />}
      {(stage === 'reveal' || stage === 'open') && <Invitation />}
      {stage !== 'open' && <Intro onOpen={handleOpen} />}
      {stage !== 'intro' && (
        <button
          className={`music-toggle ${playing ? 'on' : ''}`}
          onClick={toggleMusic}
          aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
        >
          <span /><span /><span />
        </button>
      )}
    </>
  )
}

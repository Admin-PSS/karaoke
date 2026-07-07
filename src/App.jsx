import { useEffect, useMemo, useState } from 'react'
import SearchPanel from './components/SearchPanel.jsx'
import BrowsePanel from './components/BrowsePanel.jsx'
import Queue from './components/Queue.jsx'

const MODES = [
  { value: 'browse', label: 'Browse' },
  { value: 'search', label: 'Search' },
]

export default function App() {
  const [songs, setSongs] = useState(null)
  const [mode, setMode] = useState('browse')
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/songs.json`)
      .then((res) => res.json())
      .then(setSongs)
  }, [])

  const markedIds = useMemo(() => new Set(queue.map((s) => s.id)), [queue])

  function handleMark(song) {
    setQueue((q) => (q.some((s) => s.id === song.id) ? q : [...q, song]))
  }

  function handlePlay(index) {
    setCurrentIndex(index)
  }

  function handleStop() {
    setCurrentIndex(null)
  }

  function handleSkip() {
    if (currentIndex == null) return
    setQueue((q) => q.filter((_, i) => i !== currentIndex))
    setCurrentIndex((i) => (i == null ? null : i >= queue.length - 1 ? null : i))
  }

  function handleRemove(id) {
    const removedIndex = queue.findIndex((s) => s.id === id)
    setQueue((q) => q.filter((s) => s.id !== id))
    setCurrentIndex((i) => {
      if (i == null) return null
      if (removedIndex === i) return null
      if (removedIndex < i) return i - 1
      return i
    })
  }

  if (!songs) {
    return <div className="app-loading">Loading songs…</div>
  }

  return (
    <div className="app">
      <div className="search-panel">
        <h1>KaraoK</h1>
        <div className="tabs">
          {MODES.map((m) => (
            <button
              key={m.value}
              className={m.value === mode ? 'tab active' : 'tab'}
              onClick={() => setMode(m.value)}
            >
              {m.label}
            </button>
          ))}
        </div>
        {mode === 'search' ? (
          <SearchPanel songs={songs} onMark={handleMark} markedIds={markedIds} />
        ) : (
          <BrowsePanel songs={songs} onMark={handleMark} markedIds={markedIds} />
        )}
      </div>
      <Queue
        queue={queue}
        currentIndex={currentIndex}
        onPlay={handlePlay}
        onStop={handleStop}
        onSkip={handleSkip}
        onRemove={handleRemove}
      />
    </div>
  )
}

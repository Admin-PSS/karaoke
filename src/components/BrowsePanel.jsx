import { useMemo, useState } from 'react'
import SongResultsList from './SongResultsList.jsx'

const CATEGORIES = [
  { value: 'singer', label: 'Singer' },
  { value: 'songName', label: 'Song Name' },
  { value: 'album', label: 'Album' },
]

const VALUE_LIMIT = 500
const MYANMAR_START = 0x1000
const MYANMAR_END = 0x109f

function bucketFor(value) {
  const ch = [...value][0] ?? ''
  const cp = ch.codePointAt(0) ?? 0
  if (cp >= MYANMAR_START && cp <= MYANMAR_END) return ch
  if (/[A-Za-z]/.test(ch)) return 'A-Z'
  return '#'
}

export default function BrowsePanel({ songs, onMark, markedIds }) {
  const [category, setCategory] = useState('singer')
  const [filterText, setFilterText] = useState('')
  const [selectedLetter, setSelectedLetter] = useState(null)
  const [selectedValue, setSelectedValue] = useState(null)

  const categoryLabel = CATEGORIES.find((c) => c.value === category).label

  const values = useMemo(() => {
    const counts = new Map()
    for (const song of songs) {
      const value = song[category]
      if (!value) continue
      counts.set(value, (counts.get(value) || 0) + 1)
    }
    return [...counts.entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => a.value.localeCompare(b.value))
  }, [songs, category])

  const letters = useMemo(() => {
    const set = new Set(values.map((v) => bucketFor(v.value)))
    const myanmar = [...set]
      .filter((l) => l !== 'A-Z' && l !== '#')
      .sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
    const tail = []
    if (set.has('A-Z')) tail.push('A-Z')
    if (set.has('#')) tail.push('#')
    return [...myanmar, ...tail]
  }, [values])

  const filteredValues = useMemo(() => {
    let list = values
    if (selectedLetter) list = list.filter((v) => bucketFor(v.value) === selectedLetter)
    const q = filterText.trim().toLowerCase()
    if (q) list = list.filter((v) => v.value.toLowerCase().includes(q))
    return list
  }, [values, selectedLetter, filterText])

  const isBrowsing = Boolean(selectedLetter) || Boolean(filterText.trim())
  const shownValues = filteredValues.slice(0, VALUE_LIMIT)

  const matchingSongs = useMemo(() => {
    if (!selectedValue) return []
    return songs.filter((song) => song[category] === selectedValue)
  }, [songs, category, selectedValue])

  function selectCategory(next) {
    setCategory(next)
    setFilterText('')
    setSelectedLetter(null)
    setSelectedValue(null)
  }

  function selectLetter(letter) {
    setSelectedLetter((current) => (current === letter ? null : letter))
  }

  if (selectedValue) {
    return (
      <div>
        <button onClick={() => setSelectedValue(null)}>← Back to {categoryLabel} list</button>
        <h2 className="browse-selected-title">{selectedValue}</h2>
        <SongResultsList songs={matchingSongs} onMark={onMark} markedIds={markedIds} />
      </div>
    )
  }

  return (
    <div>
      <div className="tabs">
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            className={c.value === category ? 'tab active' : 'tab'}
            onClick={() => selectCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="letter-strip">
        {letters.map((letter) => (
          <button
            key={letter}
            className={letter === selectedLetter ? 'letter-button active' : 'letter-button'}
            onClick={() => selectLetter(letter)}
          >
            {letter}
          </button>
        ))}
      </div>

      <div className="search-controls">
        <input
          type="text"
          placeholder={`Filter ${categoryLabel.toLowerCase()}s...`}
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
      </div>

      {isBrowsing ? (
        <>
          <div className="results-meta">
            {filteredValues.length} {categoryLabel.toLowerCase()}
            {filteredValues.length === 1 ? '' : 's'}
            {filteredValues.length > VALUE_LIMIT ? ` (showing first ${VALUE_LIMIT})` : ''}
          </div>
          <ul className="results-list">
            {shownValues.map((v) => (
              <li className="value-row" key={v.value}>
                <button className="value-button" onClick={() => setSelectedValue(v.value)}>
                  <span>{v.value}</span>
                  <span className="value-count">{v.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="empty-state">
          Pick a letter above, or type to filter {values.length} {categoryLabel.toLowerCase()}s.
        </div>
      )}
    </div>
  )
}

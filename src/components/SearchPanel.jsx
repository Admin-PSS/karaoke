import { useMemo, useState } from 'react'
import SongResultsList from './SongResultsList.jsx'

const FIELDS = [
  { value: 'all', label: 'All' },
  { value: 'singer', label: 'Singer' },
  { value: 'songName', label: 'Song Name' },
  { value: 'album', label: 'Album' },
]

export default function SearchPanel({ songs, onMark, markedIds }) {
  const [query, setQuery] = useState('')
  const [field, setField] = useState('all')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return songs.filter((song) => {
      if (field === 'all') {
        return (
          song.singer.toLowerCase().includes(q) ||
          song.songName.toLowerCase().includes(q) ||
          song.album.toLowerCase().includes(q)
        )
      }
      return song[field].toLowerCase().includes(q)
    })
  }, [songs, query, field])

  return (
    <div>
      <div className="search-controls">
        <select value={field} onChange={(e) => setField(e.target.value)}>
          {FIELDS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Search songs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {query.trim() && <SongResultsList songs={results} onMark={onMark} markedIds={markedIds} />}
    </div>
  )
}

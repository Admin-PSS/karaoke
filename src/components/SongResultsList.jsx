const RESULT_LIMIT = 200

export default function SongResultsList({ songs, onMark, markedIds, limit = RESULT_LIMIT }) {
  const shown = songs.slice(0, limit)

  return (
    <>
      <div className="results-meta">
        {songs.length} song{songs.length === 1 ? '' : 's'}
        {songs.length > limit ? ` (showing first ${limit})` : ''}
      </div>
      <ul className="results-list">
        {shown.map((song) => {
          const alreadyMarked = markedIds.has(song.id)
          return (
            <li className="result-row" key={song.id}>
              <div className="info">
                <div className="song-name">{song.songName}</div>
                <div className="meta">
                  {song.singer}
                  {song.album ? ` — ${song.album}` : ''}
                </div>
              </div>
              <button disabled={alreadyMarked} onClick={() => onMark(song)}>
                {alreadyMarked ? 'Marked' : 'Mark'}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

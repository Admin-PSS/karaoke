import Player from './Player.jsx'

export default function Queue({ queue, currentIndex, onPlay, onStop, onSkip, onRemove }) {
  const currentSong = currentIndex != null ? queue[currentIndex] : null

  return (
    <div className="queue-panel">
      <h1>Up Next</h1>

      <Player song={currentSong} />
      {currentSong && (
        <div className="player-controls">
          <button onClick={onStop}>Stop</button>
          <button onClick={onSkip} disabled={queue.length === 0}>
            Skip to next
          </button>
        </div>
      )}
      {!currentSong && queue.length > 0 && (
        <div className="player-controls">
          <button onClick={() => onPlay(0)}>Play queue</button>
        </div>
      )}

      {queue.length === 0 && <div className="empty-state">No songs marked yet. Search and mark songs to build your queue.</div>}

      <ul className="queue-list">
        {queue.map((song, index) => (
          <li className={`queue-row${index === currentIndex ? ' playing' : ''}`} key={song.id}>
            <div className="info">
              <div className="song-name">{song.songName}</div>
              <div className="meta">{song.singer}</div>
            </div>
            {index !== currentIndex && <button onClick={() => onPlay(index)}>Play</button>}
            <button onClick={() => onRemove(song.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

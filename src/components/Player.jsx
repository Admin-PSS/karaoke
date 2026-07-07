export default function Player({ song }) {
  if (!song) return null

  return (
    <div className="player-wrap">
      <div className="now-playing-title">
        {song.songName} — {song.singer}
      </div>
      <iframe
        key={song.id}
        src={`https://drive.google.com/file/d/${song.id}/preview`}
        allow="autoplay"
        title={song.songName}
      />
    </div>
  )
}

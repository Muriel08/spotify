function SongList({ songs, onAddToPlaylist, onPlay, currentSong }) {
  if (!songs.length) {
    return <p>No hay canciones</p>;
  }

  return (
    <ul className="song-list">
      {songs.map((song) => {
        const isPlaying = currentSong?._id === song._id;

        return (
          <li
            key={song._id}
            className={`song-item ${isPlaying ? 'playing' : ''}`}
          >
            <div className="song-info">
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>

            <div className="song-actions">
              <button onClick={() => onPlay(song)}>
                {isPlaying ? '⏸' : '▶'}
              </button>
              <button onClick={() => onAddToPlaylist(song)}>➕</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default SongList;

function SongList({
  songs = [],
  currentPlaylist,
  onAddToPlaylist,
  onPlay,
}) {
  if (!songs.length) {
    return <p>No hay canciones disponibles</p>;
  }

  return (
    <ul className="song-list">
      {songs.map((song) => (
        <li key={song._id} className="song-item">
          <div className="song-info">
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
          </div>

          <div className="song-actions">
            {/* ▶ Reproducir */}
            <button
              onClick={() => onPlay(song)}
              title="Reproducir"
            >
              ▶
            </button>

            {/* ➕ Agregar a playlist */}
            <button
              onClick={() => onAddToPlaylist(song)}
              disabled={!currentPlaylist}
              title={
                currentPlaylist
                  ? 'Agregar a playlist'
                  : 'Seleccioná una playlist primero'
              }
            >
              ➕
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default SongList;

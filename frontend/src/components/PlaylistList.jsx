function PlaylistList({ playlists, current, onSelect }) {
  if (playlists.length === 0) {
    return <p>No hay playlists creadas</p>;
  }

  return (
    <div className="playlist-list">
      {playlists.map((playlist) => {
        const selected = current?.id === playlist.id;

        return (
          <div
            key={playlist.id}
            className={`playlist-card ${selected ? 'selected' : ''}`}
            onClick={() => onSelect(playlist)}
          >
            <h3>{playlist.name}</h3>
            <p>{playlist.songs.length} canciones</p>
          </div>
        );
      })}
    </div>
  );
}

export default PlaylistList;

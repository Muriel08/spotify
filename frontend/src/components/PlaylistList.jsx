function PlaylistList({ playlists, current, onSelect }) {
  if (!playlists.length) {
    return <p>No hay playlists creadas</p>;
  }

  return (
    <div className="playlist-list">
      {playlists.map((playlist) => {
        const selected = current?._id === playlist._id;

        return (
          <div
            key={playlist._id}
            className={`playlist-card ${selected ? 'selected' : ''}`}
            onClick={() => onSelect(playlist)}
          >
            <h3>{playlist.name}</h3>
            <p>{playlist.songs?.length || 0} canciones</p>
          </div>
        );
      })}
    </div>
  );
}

export default PlaylistList;

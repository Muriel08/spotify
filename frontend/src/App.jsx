import { useEffect, useState } from 'react';
import './App.css';

import PlaylistForm from './components/PlaylistForm';
import PlaylistList from './components/PlaylistList';
import SongList from './components/SongList';

function App() {
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // CARGAR CANCIONES
  // =========================
  useEffect(() => {
    fetch('http://localhost:3000/songs')
      .then((res) => {
        if (!res.ok) throw new Error('Error cargando canciones');
        return res.json();
      })
      .then((data) => setSongs(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setSongs([]);
      });
  }, []);

  // =========================
  // CARGAR PLAYLISTS
  // =========================
  useEffect(() => {
    fetch('http://localhost:3000/playlists')
      .then((res) => {
        if (!res.ok) throw new Error('Error cargando playlists');
        return res.json();
      })
      .then((data) => setPlaylists(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setPlaylists([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // =========================
  // CREAR PLAYLIST
  // =========================
  const createPlaylist = (playlist) => {
    fetch('http://localhost:3000/playlists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: playlist.name }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Error creando playlist');
        return res.json();
      })
      .then((newPlaylist) => {
        setPlaylists((prev) => [...prev, newPlaylist]);
      })
      .catch(console.error);
  };

  // =========================
  // AGREGAR CANCIÓN A PLAYLIST
  // =========================
  const addSongToPlaylist = (song) => {
    if (!currentPlaylist) return;

    fetch(
      `http://localhost:3000/playlists/${currentPlaylist._id}/songs/${song._id}`,
      { method: 'POST' },
    )
      .then((res) => {
        if (!res.ok) throw new Error('Error agregando canción');
        return res.json();
      })
      .then((updatedPlaylist) => {
        setPlaylists((prev) =>
          prev.map((pl) =>
            pl._id === updatedPlaylist._id ? updatedPlaylist : pl,
          ),
        );
        setCurrentPlaylist(updatedPlaylist);
      })
      .catch(console.error);
  };

  // =========================
  // QUITAR CANCIÓN DE PLAYLIST
  // =========================
  const removeSongFromPlaylist = (songId) => {
    if (!currentPlaylist) return;

    fetch(
      `http://localhost:3000/playlists/${currentPlaylist._id}/songs/${songId}`,
      { method: 'DELETE' },
    )
      .then((res) => {
        if (!res.ok) throw new Error('Error quitando canción');
        return res.json();
      })
      .then((updatedPlaylist) => {
        setPlaylists((prev) =>
          prev.map((pl) =>
            pl._id === updatedPlaylist._id ? updatedPlaylist : pl,
          ),
        );
        setCurrentPlaylist(updatedPlaylist);
      })
      .catch(console.error);
  };

  // =========================
  // RENDER
  // =========================
  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>🎧 MyMusic</h2>
        <nav>
          <p>🎵 Canciones</p>
          <p>📂 Playlists</p>
        </nav>
      </aside>

      {/* CONTENIDO */}
      <main className="content">
        <h1>Playlists</h1>

        {loading ? (
          <p>Cargando...</p>
        ) : (
          <div className="main-grid">
            {/* IZQUIERDA */}
            <section className="songs-section">
              <PlaylistForm onCreate={createPlaylist} />

              <PlaylistList
                playlists={playlists}
                current={currentPlaylist}
                onSelect={setCurrentPlaylist}
              />

              <h2 style={{ marginTop: 30 }}>Canciones</h2>

              <SongList
                songs={songs}
                currentPlaylist={currentPlaylist}
                onAddToPlaylist={addSongToPlaylist}
                onPlay={setCurrentSong}
              />
            </section>

            {/* DERECHA – REPRODUCTOR + PLAYLIST */}
            <section className="player-large">
              {currentPlaylist ? (
                <>
                  <div className="player-header">
                    <h2>{currentPlaylist.name}</h2>
                    <p>{currentPlaylist.songs?.length || 0} canciones</p>
                  </div>

                  <div className="player-controls">
                    <button>⏮</button>
                    <button>▶</button>
                    <button>⏭</button>
                  </div>

                  <ul className="playlist-songs">
                    {currentPlaylist.songs?.length ? (
                      currentPlaylist.songs.map((song) => (
                        <li
                          key={song._id}
                          className="playlist-song-item"
                        >
                          <span>
                            {song.title} – {song.artist}
                          </span>
                          <button
                            onClick={() =>
                              removeSongFromPlaylist(song._id)
                            }
                            title="Quitar de la playlist"
                          >
                            ❌
                          </button>
                        </li>
                      ))
                    ) : (
                      <p>La playlist está vacía</p>
                    )}
                  </ul>
                </>
              ) : (
                <p>Seleccioná una playlist</p>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

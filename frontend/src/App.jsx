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
  const [artistFilter, setArtistFilter] = useState('');
  const [titleFilter, setTitleFilter] = useState('');

  // =========================
  // CARGAR CANCIONES (CON FILTROS)
  // =========================
  useEffect(() => {
    const params = new URLSearchParams();

    if (artistFilter) params.append('artist', artistFilter);
    if (titleFilter) params.append('title', titleFilter);

    fetch(`http://localhost:3000/songs?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Error cargando canciones');
        return res.json();
      })
      .then((data) => {
        const parsedSongs = Array.isArray(data)
          ? data.map((song) => ({
              ...song,
              audioUrl:
                'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
            }))
          : [];

        setSongs(parsedSongs);
      })
      .catch((err) => {
        console.error(err);
        setSongs([]);
      });
  }, [artistFilter, titleFilter]);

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
      { method: 'POST' }
    )
      .then((res) => {
        if (!res.ok) throw new Error('Error agregando canción');
        return res.json();
      })
      .then((updatedPlaylist) => {
        setPlaylists((prev) =>
          prev.map((pl) =>
            pl._id === updatedPlaylist._id ? updatedPlaylist : pl
          )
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
      { method: 'DELETE' }
    )
      .then((res) => {
        if (!res.ok) throw new Error('Error quitando canción');
        return res.json();
      })
      .then((updatedPlaylist) => {
        setPlaylists((prev) =>
          prev.map((pl) =>
            pl._id === updatedPlaylist._id ? updatedPlaylist : pl
          )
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

              {/* FILTROS */}
              <div className="filters">
                <input
                  type="text"
                  placeholder="Filtrar por artista"
                  value={artistFilter}
                  onChange={(e) => setArtistFilter(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Filtrar por título"
                  value={titleFilter}
                  onChange={(e) => setTitleFilter(e.target.value)}
                />
              </div>

              <h2 style={{ marginTop: 30 }}>Canciones</h2>

              <SongList
                songs={songs}
                currentPlaylist={currentPlaylist}
                onAddToPlaylist={addSongToPlaylist}
                onPlay={setCurrentSong}
                currentSong={currentSong}   

              />

            </section>

            {/* DERECHA – REPRODUCTOR */}
            <section className="player-large">
              {currentSong ? (
                <>
                  <h2>Reproduciendo</h2>
                  <h3>{currentSong.title}</h3>
                  <p>{currentSong.artist}</p>

                  <audio
                    src={currentSong.audioUrl}
                    controls
                    autoPlay
                    style={{ width: '100%', marginTop: 20 }}
                  />

                  {currentPlaylist && (
                    <>
                      <h4 style={{ marginTop: 30 }}>
                        Playlist: {currentPlaylist.name}
                      </h4>

                      <ul>
                        {currentPlaylist.songs?.map((song) => (
                          <li key={song._id}>
                            {song.title} – {song.artist}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              ) : (
                <>
                  <h2>🎧 Reproductor</h2>
                  <p>Seleccioná una canción para reproducir</p>
                </>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

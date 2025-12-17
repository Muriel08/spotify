import { useState } from 'react';

function SongForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [duration, setDuration] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    onCreate({
      title,
      artist,
      duration: Number(duration),
    });

    setTitle('');
    setArtist('');
    setDuration('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar canción</h2>

      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        placeholder="Artista"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Duración (segundos)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        required
      />

      <button type="submit">Crear</button>
    </form>
  );
}

export default SongForm;

import { useState } from 'react';

function PlaylistForm({ onCreate }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    onCreate({ name });
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="playlist-form">
      <input
        type="text"
        placeholder="Nombre de la playlist"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">
        ➕ Crear playlist
      </button>
    </form>
  );
}

export default PlaylistForm;

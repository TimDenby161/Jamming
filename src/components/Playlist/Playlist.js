import React, { useState } from 'react';
import Tracklist from '../Tracklist/Tracklist';
import styles from './Playlist.module.css';

function Playlist({ playlist, onSave }) {
  const [playlistName, setPlaylistName] = useState(playlist.name);

  const handleNameChange = (e) => {
    setPlaylistName(e.target.value);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <input
        type="text"
        value={playlistName}
        onChange={handleNameChange}
        className="w-full p-2 border rounded mb-4"
        placeholder="Playlist Name"
      />
      <Tracklist tracks={playlist.tracks} />
      <button
        onClick={onSave}
        className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
      >
        Save to Spotify
      </button>
    </div>
  );
}

export default Playlist;

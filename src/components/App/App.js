import React from 'react';
import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';
import Playlist from '../Playlist/Playlist';
import './App.module.css';

const mockSearchResults = [
  { id: '1', name: 'Song 1', artist: 'Artist 1', album: 'Album 1', uri: 'spotify:track:1' },
  { id: '2', name: 'Song 2', artist: 'Artist 2', album: 'Album 2', uri: 'spotify:track:2' },
];

const mockPlaylist = {
  name: 'My Playlist',
  tracks: [
    { id: '3', name: 'Song 3', artist: 'Artist 3', album: 'Album 3', uri: 'spotify:track:3' },
  ],
};

function App() {
  const handleSearch = (query) => {
    console.log('Search query:', query);
    // Future API call will go here
  };

  const handleSave = () => {
    console.log('Saving playlist to Spotify');
    // Future Spotify API call will go here
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Jammming</h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <SearchBar onSearch={handleSearch} />
          <SearchResults tracks={mockSearchResults} />
        </div>
        <div>
          <Playlist playlist={mockPlaylist} onSave={handleSave} />
        </div>
      </div>
    </div>
  );
}

export default App;

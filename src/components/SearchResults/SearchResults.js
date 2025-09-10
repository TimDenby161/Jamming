import React from 'react';
import Tracklist from '../Tracklist/Tracklist';
import styles from './SearchResults.module.css';

function SearchResults({ tracks }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Search Results</h2>
      <Tracklist tracks={tracks} />
    </div>
  );
}

export default SearchResults;

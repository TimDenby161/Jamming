import React from 'react';
import styles from './Track.module.css';

function Track({ track }) {
  return (
    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
      <div>
        <p className="font-semibold">{track.name}</p>
        <p className="text-sm text-gray-600">{track.artist} | {track.album}</p>
      </div>
      <button className="text-blue-500 hover:text-blue-700">+</button>
    </div>
  );
}

export default Track;
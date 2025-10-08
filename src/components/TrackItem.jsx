import React from "react";

export default function TrackItem({ track }) {
  const { trackId, artworkUrl60, trackName, artistName, previewUrl } = track;
  return (
    <li key={trackId} className="item">
      <img
        src={artworkUrl60}
        alt={trackName || "Artwork"}
        width={60}
        height={60}
        className="item__cover"
      />
      <div className="item__body">
        <div className="item__title">{trackName || "—"}</div>
        <div className="item__artist">{artistName || "Unknown Artist"}</div>
        {previewUrl ? (
          <div className="item__audio">
            <audio controls src={previewUrl} className="item__audio-el" preload="none" />
          </div>
        ) : (
          <div className="item__no-preview">Нет превью</div>
        )}
      </div>
    </li>
  );
}

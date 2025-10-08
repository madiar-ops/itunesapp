import React from "react";
import TrackItem from "./TrackItem";

export default function TracksList({ tracks }) {
  if (!tracks?.length) return null;
  return (
    <ul className="grid">
      {tracks.map((t) => (
        <TrackItem key={t.trackId} track={t} />
      ))}
    </ul>
  );
}

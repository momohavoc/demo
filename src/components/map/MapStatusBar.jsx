import { Navigation } from "lucide-react";

const fmt = (v) => v.toFixed(5);

export default function MapStatusBar({ cursor, scale }) {
  return (
    <div className="map-status">
      <span className="map-status__coords">
        <Navigation size={13} fill="currentColor" />
        {fmt(cursor.lat)}, {fmt(cursor.lng)}
      </span>
      <span className="map-status__scale" style={{ width: scale.widthPx }}>
        {scale.label}
      </span>
    </div>
  );
}

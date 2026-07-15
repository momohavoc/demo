import {
  MapPin,
  Users,
  Car,
  Navigation,
  Flag,
  CircleDot,
  Share2,
} from "lucide-react";

/**
 * Sidebar navigation. Each entry drives the sidebar button,
 * the slide-out panel header, its empty state, and its CTA.
 */
export const NAV_ITEMS = [
  { id: "sectors", label: "Sectors", singular: "Sector", icon: MapPin },
  { id: "teams", label: "Teams", singular: "Team", icon: Users },
  { id: "vehicles", label: "Vehicles", singular: "Vehicle", icon: Car },
  { id: "tracks", label: "Tracks", singular: "Track", icon: Navigation },
  { id: "markers", label: "Markers", singular: "Marker", icon: Flag },
  { id: "zones", label: "Zones", singular: "Zone", icon: CircleDot },
  { id: "terminals", label: "Terminals", singular: "Terminal", icon: Share2 },
];

/** Map defaults (Charleston, SC) */
export const MAP_CONFIG = {
  center: [32.85, -79.99],
  zoom: 11,
  minZoom: 3,
  maxZoom: 18,
  // Esri World Imagery — free satellite basemap
  tileUrl:
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  attribution:
    "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
};

/** Demo sector polygon (white outline over Charleston harbor) */
export const SECTOR_POLYGON = [
  [32.925, -80.01],
  [32.86, -79.72],
  [32.66, -79.83],
  [32.665, -80.03],
];

/** Demo friendly-unit position (green square) */
export const UNIT_POSITION = [32.83, -79.905];

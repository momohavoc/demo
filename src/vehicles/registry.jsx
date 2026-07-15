/**
 * Vehicle type registry.
 *
 * Adding a new vehicle type = adding one entry here. Everything else
 * (create form, map markers, detail card, sizing) reads from this map.
 *
 * lengthMeters drives "true to scale" marker sizing: the marker grows
 * as you zoom in until it matches the vehicle's real footprint, and is
 * clamped to [minIconPx, maxIconPx] so it stays visible when zoomed out.
 */
export const VEHICLE_TYPES = {
  boat: {
    id: "boat",
    label: "Boat",
    lengthMeters: 5,
    minIconPx: 20,
    maxIconPx: 96,
    voltage: 26,
    speedUnit: "kt",
    defaultMode: "Free Float",
    glyph: (color) => `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="${color}">
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M12 1.1 C14.9 3 19 6.3 19 10.2 V18.5 A4.3 4.3 0 0 1 14.7 22.8 H9.3
             A4.3 4.3 0 0 1 5 18.5 V10.2 C5 6.3 9.1 3 12 1.1 Z
             M12 17.6 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5 Z"/>
      </svg>`,
  },
  drone: {
    id: "drone",
    label: "Drone",
    lengthMeters: 1.2,
    minIconPx: 15,
    maxIconPx: 64,
    voltage: 15,
    speedUnit: "kt",
    defaultMode: "Free Float",
    glyph: (color) => `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
        fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round">
        <circle cx="5" cy="5" r="2.6"/><circle cx="19" cy="5" r="2.6"/>
        <circle cx="5" cy="19" r="2.6"/><circle cx="19" cy="19" r="2.6"/>
        <path d="M7 7 L10 10 M17 7 L14 10 M7 17 L10 14 M17 17 L14 14"/>
        <rect x="9.4" y="9.4" width="5.2" height="5.2" rx="1.4"
          fill="${color}" stroke="none"/>
      </svg>`,
  },
};

export const VEHICLE_TYPE_LIST = Object.values(VEHICLE_TYPES);

/** Suggest the next name for a type, e.g. boat000, boat001, drone000 */
export function suggestName(typeId, vehicles) {
  const count = vehicles.filter((v) => v.typeId === typeId).length;
  return `${typeId}${String(count).padStart(3, "0")}`;
}

let seq = 0;

/** Build a full vehicle record from a placement draft + map position */
export function buildVehicle(draft, position, vehicles) {
  const type = VEHICLE_TYPES[draft.typeId];
  return {
    id: `v-${Date.now()}-${seq++}`,
    name: draft.name?.trim() || suggestName(draft.typeId, vehicles),
    typeId: draft.typeId,
    position, // [lat, lng]
    team: null,
    mode: type.defaultMode,
    stats: {
      speedKt: 0,
      batteryPct: 60 + Math.floor(Math.random() * 40),
      voltage: type.voltage,
    },
  };
}

/** Small React helper to render a type glyph inline (panel rows, cards) */
export function TypeGlyph({ typeId, size = 20, color = "#cfd6dd" }) {
  const type = VEHICLE_TYPES[typeId];
  if (!type) return null;
  return (
    <span
      className="type-glyph"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: type.glyph(color) }}
    />
  );
}

import { useEffect, useState } from "react";

const NICE_MILES = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
const TARGET_PX = 110;

/**
 * Tracks the cursor position over a leaflet map instance.
 */
export function useCursorLatLng(map, initial) {
  const [cursor, setCursor] = useState(initial);

  useEffect(() => {
    if (!map) return undefined;
    const onMove = (e) => setCursor(e.latlng);
    map.on("mousemove", onMove);
    return () => map.off("mousemove", onMove);
  }, [map]);

  return cursor;
}

/**
 * Fires the callback with the clicked latlng. Leaflet already
 * suppresses `click` while dragging, so pans don't trigger it.
 */
export function useMapClick(map, onClick) {
  useEffect(() => {
    if (!map) return undefined;
    map.on("click", onClick);
    return () => map.off("click", onClick);
  }, [map, onClick]);
}

/**
 * Computes a "nice" scale bar (e.g. 5 MI) for the current zoom by
 * measuring real ground distance across a fixed pixel span near the
 * bottom-left corner, then snapping to a round mileage.
 */
export function useScaleBar(map) {
  const [scale, setScale] = useState({ label: "5 MI", widthPx: 120 });

  useEffect(() => {
    if (!map) return undefined;

    const update = () => {
      const size = map.getSize();
      const y = size.y - 30;
      const a = map.containerPointToLatLng([16, y]);
      const b = map.containerPointToLatLng([16 + TARGET_PX, y]);
      const meters = a.distanceTo(b);
      const milesAtTarget = meters / 1609.344;
      const metersPerPx = meters / TARGET_PX;

      const nice =
        NICE_MILES.find((m) => m >= milesAtTarget) ??
        NICE_MILES[NICE_MILES.length - 1];
      const widthPx = (nice * 1609.344) / metersPerPx;

      setScale({
        label: `${nice < 1 ? nice : Math.round(nice)} MI`,
        widthPx: Math.round(widthPx),
      });
    };

    update();
    map.on("zoomend moveend resize", update);
    return () => map.off("zoomend moveend resize", update);
  }, [map]);

  return scale;
}

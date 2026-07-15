import { useEffect, useState } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";
import { useVehicles } from "../../state/VehiclesContext.jsx";
import { VEHICLE_TYPES } from "../../vehicles/registry.jsx";

const COLOR_DEFAULT = "#c9ced6";
const COLOR_SELECTED = "#3ed6c5";

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Web-mercator ground resolution at a latitude + zoom (m / px) */
const metersPerPixel = (lat, zoom) =>
  (156543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom;

/**
 * Marker size tracks the vehicle's real footprint: lengthMeters
 * converted to pixels at the current zoom, clamped so it never
 * disappears when zoomed out (and drones read smaller than boats).
 */
function buildIcon(vehicle, selected, zoom) {
  const type = VEHICLE_TYPES[vehicle.typeId];
  const mpp = metersPerPixel(vehicle.position[0], zoom);
  const px = Math.round(
    Math.min(type.maxIconPx, Math.max(type.minIconPx, type.lengthMeters / mpp))
  );

  const color = selected ? COLOR_SELECTED : COLOR_DEFAULT;
  const selection = selected
    ? `<span class="vm__label">${escapeHtml(vehicle.name)}</span>
       <span class="vm__bk vm__bk--tl"></span>
       <span class="vm__bk vm__bk--tr"></span>
       <span class="vm__bk vm__bk--bl"></span>
       <span class="vm__bk vm__bk--br"></span>`
    : "";

  return L.divIcon({
    className: "vm-wrap",
    html: `<div class="vm" style="width:${px}px;height:${px}px">
             ${selection}${type.glyph(color)}
           </div>`,
    iconSize: [px, px],
    iconAnchor: [px / 2, px / 2],
  });
}

export default function VehicleMarkers() {
  const map = useMap();
  const { vehicles, selectedId, dispatch } = useVehicles();
  const [zoom, setZoom] = useState(map.getZoom());

  useEffect(() => {
    const onZoom = () => setZoom(map.getZoom());
    map.on("zoomend", onZoom);
    return () => map.off("zoomend", onZoom);
  }, [map]);

  return vehicles.map((vehicle) => (
    <Marker
      key={vehicle.id}
      position={vehicle.position}
      icon={buildIcon(vehicle, vehicle.id === selectedId, zoom)}
      eventHandlers={{
        click: () => dispatch({ type: "select", id: vehicle.id }),
      }}
    />
  ));
}

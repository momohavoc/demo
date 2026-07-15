import { useCallback, useEffect, useState } from "react";
import { MapContainer, TileLayer, Polygon, CircleMarker } from "react-leaflet";
import L from "leaflet";
import { MAP_CONFIG, SECTOR_POLYGON } from "../../constants/config.js";
import {
  useCursorLatLng,
  useMapClick,
  useScaleBar,
} from "../../hooks/useMapEvents.js";
import { useVehicles } from "../../state/VehiclesContext.jsx";
import CoordinatePopup from "./CoordinatePopup.jsx";
import MapControls from "./MapControls.jsx";
import MapStatusBar from "./MapStatusBar.jsx";
import VehicleMarkers from "./VehicleMarkers.jsx";
import VehicleDetailCard from "./VehicleDetailCard.jsx";

export default function MapView() {
  const [map, setMap] = useState(null);
  const [popup, setPopup] = useState(null); // L.LatLng | null
  const { vehicles, selectedId, placement, focusRequest, dispatch } =
    useVehicles();

  const cursor = useCursorLatLng(map, L.latLng(...MAP_CONFIG.center));
  const scale = useScaleBar(map);

  // Map click: placement mode consumes the click, otherwise open the
  // coordinate popup (vehicle markers handle their own clicks).
  const handleClick = useCallback(
    (e) => {
      if (placement) {
        dispatch({
          type: "place-vehicle",
          position: [e.latlng.lat, e.latlng.lng],
        });
      } else {
        setPopup(e.latlng);
      }
    },
    [placement, dispatch]
  );
  useMapClick(map, handleClick);

  // Escape cancels placement / closes the coordinate popup
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (placement) dispatch({ type: "cancel-placement" });
      else setPopup(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [placement, dispatch]);

  // Fly to a vehicle when the panel (or the locate button) asks for it
  useEffect(() => {
    if (!map || !focusRequest) return;
    const vehicle = vehicles.find((v) => v.id === focusRequest.id);
    if (vehicle) {
      map.flyTo(vehicle.position, Math.max(map.getZoom(), 15), {
        duration: 0.8,
      });
    }
  }, [focusRequest, map]); // eslint-disable-line react-hooks/exhaustive-deps

  const resetView = () =>
    map?.setView(MAP_CONFIG.center, MAP_CONFIG.zoom, { animate: true });

  const selectedVehicle = vehicles.find((v) => v.id === selectedId);

  return (
    <div className="map-wrap" data-tour="chart">
      <MapContainer
        ref={setMap}
        className="map-root"
        center={MAP_CONFIG.center}
        zoom={MAP_CONFIG.zoom}
        minZoom={MAP_CONFIG.minZoom}
        maxZoom={MAP_CONFIG.maxZoom}
        zoomControl={false}
        attributionControl={false}
        scrollWheelZoom
        touchZoom
        doubleClickZoom
      >
        <TileLayer
          url={MAP_CONFIG.tileUrl}
          attribution={MAP_CONFIG.attribution}
        />

        <Polygon
          positions={SECTOR_POLYGON}
          pathOptions={{
            color: "#f4f6f8",
            weight: 3,
            fillColor: "#1c3042",
            fillOpacity: 0.38,
          }}
        />

        <VehicleMarkers />

        {popup && (
          <CircleMarker
            center={popup}
            radius={9}
            pathOptions={{
              color: "#0b0d10",
              weight: 3,
              fillColor: "#ffffff",
              fillOpacity: 1,
            }}
          />
        )}
      </MapContainer>

      {placement && (
        <div className="map-hint">
          Click the map to place <strong>{placement.name}</strong>
          <span className="map-hint__esc">Esc to cancel</span>
        </div>
      )}

      {selectedVehicle && <VehicleDetailCard vehicle={selectedVehicle} />}

      {popup && !placement && (
        <CoordinatePopup latlng={popup} onClose={() => setPopup(null)} />
      )}

      <MapStatusBar cursor={cursor} scale={scale} />
      <MapControls map={map} onResetView={resetView} />
    </div>
  );
}

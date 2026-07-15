import { Ruler, Layers, Search, Crosshair, Contrast, Minus, Plus } from "lucide-react";

export default function MapControls({ map, onResetView }) {
  return (
    <div className="map-controls" data-tour="bottom-right">
      <button className="map-controls__btn" title="Measure">
        <Ruler size={18} />
      </button>
      <button className="map-controls__btn" title="Layers">
        <Layers size={18} />
      </button>
      <button className="map-controls__btn" title="Search map">
        <Search size={18} />
      </button>
      <button className="map-controls__btn" title="Reset view" onClick={onResetView}>
        <Crosshair size={18} />
      </button>
      <button className="map-controls__btn" title="Contrast">
        <Contrast size={18} />
      </button>

      <div className="map-controls__zoom">
        <button title="Zoom out" onClick={() => map?.zoomOut()}>
          <Minus size={18} />
        </button>
        <div className="map-controls__zoom-divider" />
        <button title="Zoom in" onClick={() => map?.zoomIn()}>
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

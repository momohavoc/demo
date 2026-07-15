import { X, Copy, Check, Ruler, Flag, Triangle, Share2, Plus } from "lucide-react";
import useClipboard from "../../hooks/useClipboard.js";

const fmt = (v) => v.toFixed(5);

/** Small icon + corner "+" badge, matching the reference toolbar */
function BadgePlus({ icon: Icon, size = 20, filled = false }) {
  return (
    <span className="badge-plus">
      <Icon size={size} fill={filled ? "currentColor" : "none"} />
      <Plus size={10} />
    </span>
  );
}

export default function CoordinatePopup({ latlng, onClose }) {
  const { copied, copy } = useClipboard();
  const coordText = `${fmt(latlng.lat)}, ${fmt(latlng.lng)}`;

  return (
    <div className="coord-popup">
      <div className="coord-popup__header">
        <span>{coordText}</span>
        <button onClick={onClose} title="Close">
          <X size={18} />
        </button>
      </div>
      <div className="coord-popup__actions">
        <button title="Copy coordinates" onClick={() => copy(coordText)}>
          {copied ? <Check size={20} color="var(--unit-green)" /> : <Copy size={20} />}
        </button>
        <button title="Measure">
          <Ruler size={20} />
        </button>
        <button title="Add marker">
          <BadgePlus icon={Flag} />
        </button>
        <button title="Add track">
          <BadgePlus icon={Triangle} size={18} filled />
        </button>
        <button title="Add terminal">
          <BadgePlus icon={Share2} />
        </button>
      </div>
    </div>
  );
}

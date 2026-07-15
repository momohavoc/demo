import { useEffect, useRef, useState } from "react";
import {
  X,
  MoreVertical,
  MapPin,
  Users,
  BookOpen,
  Gauge,
  Zap,
  BatteryMedium,
  Trash2,
} from "lucide-react";
import { useVehicles } from "../../state/VehiclesContext.jsx";
import { VEHICLE_TYPES, TypeGlyph } from "../../vehicles/registry.jsx";

export default function VehicleDetailCard({ vehicle }) {
  const { dispatch } = useVehicles();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const type = VEHICLE_TYPES[vehicle.typeId];

  // close the kebab menu on outside click
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menuOpen]);

  return (
    <div className="vcard">
      <div className="vcard__header">
        <span className="vrow__icon">
          <TypeGlyph typeId={vehicle.typeId} size={20} />
        </span>
        <div className="vcard__titles">
          <strong>{vehicle.name}</strong>
          <span>{vehicle.team ?? "Unassigned"}</span>
        </div>
        <button
          className="panel__close"
          title="Close"
          onClick={() => dispatch({ type: "deselect" })}
        >
          <X size={18} />
        </button>
      </div>

      <div className="vcard__body">
        <div className="vcard__mode">{vehicle.mode}</div>

        <div className="vcard__stats">
          <span>
            <Gauge size={17} /> {vehicle.stats.speedKt}
            {type.speedUnit}
          </span>
          <span>
            <BatteryMedium size={17} /> {vehicle.stats.batteryPct}%
          </span>
          <span>
            <Zap size={17} /> {vehicle.stats.voltage}v
          </span>
        </div>

        <div className="vcard__actions">
          <button className="vcard__btn" title="Details">
            <BookOpen size={18} />
          </button>
          <button
            className="vcard__btn"
            title="Locate on map"
            onClick={() =>
              dispatch({ type: "select", id: vehicle.id, focus: true })
            }
          >
            <MapPin size={18} />
          </button>
          <button className="vcard__btn" title="Assign to team">
            <Users size={18} />
          </button>

          <span className="vcard__spacer" />

          <div className="vcard__menu-anchor" ref={menuRef}>
            <button
              className="vcard__btn"
              title="More"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <MoreVertical size={18} />
            </button>
            {menuOpen && (
              <div className="vcard__menu">
                <button
                  onClick={() => dispatch({ type: "delete", id: vehicle.id })}
                >
                  <Trash2 size={16} /> Delete Vehicle
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

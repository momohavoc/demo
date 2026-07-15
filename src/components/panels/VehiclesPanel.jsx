import { useState } from "react";
import { ChevronRight } from "lucide-react";
import PanelSearch from "./PanelSearch.jsx";
import { useVehicles } from "../../state/VehiclesContext.jsx";
import {
  VEHICLE_TYPE_LIST,
  suggestName,
  TypeGlyph,
} from "../../vehicles/registry.jsx";

function VehicleRow({ vehicle, selected, onClick }) {
  return (
    <button
      className={`vrow${selected ? " is-selected" : ""}`}
      onClick={onClick}
    >
      <span className="vrow__icon">
        <TypeGlyph typeId={vehicle.typeId} size={20} />
      </span>
      <span className="vrow__meta">
        <span className="vrow__name">{vehicle.name}</span>
        <span className="vrow__sub">{vehicle.team ?? "–"}</span>
      </span>
      <ChevronRight size={18} color="var(--text-dim)" />
    </button>
  );
}

function CreateVehicleForm({ form, onChange }) {
  const setType = (typeId) => {
    // keep the auto-suggested name in sync unless the user edited it
    const next = { ...form, typeId };
    if (form.name === form.suggested) {
      next.name = next.suggested = form.suggestFor(typeId);
    }
    onChange(next);
  };

  return (
    <div className="vform">
      <label className="vform__label" htmlFor="vehicle-name">
        Name
      </label>
      <input
        id="vehicle-name"
        className="vform__input"
        value={form.name}
        onChange={(e) => onChange({ ...form, name: e.target.value })}
        maxLength={32}
      />

      <label className="vform__label">Type</label>
      <div className="vtype-grid">
        {VEHICLE_TYPE_LIST.map((type) => (
          <button
            key={type.id}
            className={`vtype-card${form.typeId === type.id ? " is-active" : ""}`}
            onClick={() => setType(type.id)}
          >
            <TypeGlyph typeId={type.id} size={26} />
            <span>{type.label}</span>
            <small>≈ {type.lengthMeters} m</small>
          </button>
        ))}
      </div>

      <p className="vform__hint">
        Choose "Place on Map", then click a spot on the map to spawn the
        vehicle.
      </p>
    </div>
  );
}

export default function VehiclesPanel() {
  const { vehicles, placement, selectedId, dispatch } = useVehicles();
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null);

  const filtered = vehicles.filter((v) =>
    v.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const openForm = () => {
    const suggestFor = (typeId) => suggestName(typeId, vehicles);
    const suggested = suggestFor("boat");
    setForm({ name: suggested, typeId: "boat", suggested, suggestFor });
  };

  const startPlacement = () => {
    dispatch({
      type: "start-placement",
      draft: { name: form.name, typeId: form.typeId },
    });
    setForm(null);
  };

  return (
    <>
      <PanelSearch query={query} onChange={setQuery} />

      {form ? (
        <div className="panel__scroll">
          <CreateVehicleForm form={form} onChange={setForm} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="panel__empty">
          {vehicles.length === 0
            ? "No vehicles found."
            : "No vehicles match your search."}
        </div>
      ) : (
        <div className="panel__scroll">
          {filtered.map((v) => (
            <VehicleRow
              key={v.id}
              vehicle={v}
              selected={v.id === selectedId}
              onClick={() =>
                dispatch({ type: "select", id: v.id, focus: true })
              }
            />
          ))}
        </div>
      )}

      <div className="panel__footer">
        {form ? (
          <div className="panel__footer-row">
            <button className="btn-secondary" onClick={() => setForm(null)}>
              Cancel
            </button>
            <button className="btn-create" onClick={startPlacement}>
              Place on Map
            </button>
          </div>
        ) : placement ? (
          <button
            className="btn-secondary btn-secondary--full"
            onClick={() => dispatch({ type: "cancel-placement" })}
          >
            Cancel Placement
          </button>
        ) : (
          <button className="btn-create" onClick={openForm}>
            Create Vehicle
          </button>
        )}
      </div>
    </>
  );
}

import { useState } from "react";
import { X } from "lucide-react";
import PanelSearch from "./panels/PanelSearch.jsx";
import VehiclesPanel from "./panels/VehiclesPanel.jsx";

/**
 * Sections with real functionality register a component here.
 * Everything else falls back to the generic empty-state panel,
 * so wiring up e.g. Teams later is a one-line change.
 */
const PANEL_COMPONENTS = {
  vehicles: VehiclesPanel,
};

function GenericPanel({ item }) {
  const [query, setQuery] = useState("");
  return (
    <>
      <PanelSearch query={query} onChange={setQuery} />
      <div className="panel__empty">No {item.label.toLowerCase()} found.</div>
      <div className="panel__footer">
        <button className="btn-create">Create {item.singular}</button>
      </div>
    </>
  );
}

export default function SidePanel({ item, onClose }) {
  const Body = PANEL_COMPONENTS[item.id] ?? GenericPanel;

  return (
    <aside className="panel">
      <div className="panel__header">
        <h2>{item.label}</h2>
        <button className="panel__close" onClick={onClose} title="Close">
          <X size={18} />
        </button>
      </div>
      <Body item={item} key={item.id} />
    </aside>
  );
}

import { Search, SlidersHorizontal } from "lucide-react";

export default function PanelSearch({ query, onChange }) {
  return (
    <div className="panel__search-row">
      <div className="panel__search">
        <Search size={17} color="var(--text-dim)" />
        <input
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by name or play"
        />
      </div>
      <button title="Filters">
        <SlidersHorizontal size={20} />
      </button>
    </div>
  );
}

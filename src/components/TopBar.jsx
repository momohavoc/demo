import {
  MapPin,
  Users,
  ChevronDown,
  Plus,
  Globe,
  Rows3,
  CircleHelp,
} from "lucide-react";
import Logo from "./Logo.jsx";
import { useVehicles } from "../state/VehiclesContext.jsx";

export default function TopBar({ viewMode, onViewModeChange, onHelp }) {
  const { vehicles } = useVehicles();

  return (
    <header className="topbar">
      <Logo />

      <div className="topbar__status" data-tour="top-banner">
        <span className="topbar__status-item">
          <MapPin size={16} /> CHARLESTON
        </span>
        <span className="topbar__divider">|</span>
        <span className="topbar__status-item">
          <Users size={16} /> 0 TEAMS
        </span>
        <span className="topbar__divider">|</span>
        <span className="topbar__status-item">
          {vehicles.length} VEHICLES <ChevronDown size={16} />
        </span>
      </div>

      <div className="topbar__actions">
        <button className="btn-play">
          <Plus size={17} /> Play
        </button>

        <div className="view-toggle">
          <button
            className={viewMode === "globe" ? "is-active" : ""}
            title="Map view"
            onClick={() => onViewModeChange("globe")}
          >
            <Globe size={18} />
          </button>
          <button
            className={viewMode === "list" ? "is-active" : ""}
            title="List view"
            onClick={() => onViewModeChange("list")}
          >
            <Rows3 size={18} />
          </button>
        </div>

        <span className="topbar__divider">|</span>
        <button
          className="topbar__help"
          title="Replay walkthrough"
          onClick={onHelp}
        >
          <CircleHelp size={20} />
        </button>
        <div className="avatar">M</div>
      </div>
    </header>
  );
}

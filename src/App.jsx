import { useState } from "react";
import TopBar from "./components/TopBar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import SidePanel from "./components/SidePanel.jsx";
import MapView from "./components/map/MapView.jsx";
import Tour from "./components/tour/Tour.jsx";
import { NAV_ITEMS } from "./constants/config.js";
import { VehiclesProvider } from "./state/VehiclesContext.jsx";

export default function App() {
  const [activePanelId, setActivePanelId] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState("globe");
  // Public demo: everything (fleet included) resets on refresh, so the
  // walkthrough opens on every load too. The ? button replays it.
  const [tourOpen, setTourOpen] = useState(true);

  const activePanel = NAV_ITEMS.find((item) => item.id === activePanelId);

  const togglePanel = (id) =>
    setActivePanelId((current) => (current === id ? null : id));

  const closeTour = () => setTourOpen(false);

  // Final tour CTA: land the visitor in the Vehicles pane
  const finishTourWithVehicles = () => {
    closeTour();
    setActivePanelId("vehicles");
  };

  return (
    <VehiclesProvider>
      <div className="app">
        <TopBar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onHelp={() => setTourOpen(true)}
        />
        <div className="app-body">
          <Sidebar
            items={NAV_ITEMS}
            activeId={activePanelId}
            collapsed={sidebarCollapsed}
            onSelect={togglePanel}
            onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          />
          {activePanel && (
            <SidePanel
              item={activePanel}
              onClose={() => setActivePanelId(null)}
            />
          )}
          <MapView />
        </div>
        <Tour
          open={tourOpen}
          onClose={closeTour}
          onAction={finishTourWithVehicles}
        />
      </div>
    </VehiclesProvider>
  );
}

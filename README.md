# HAVOC — UI clone

A light React + Leaflet recreation of the HAVOC operations interface.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production
bundle in `dist/`.

## Logo

Drop your `havoc.png` into `public/`. A placeholder is included; if the
file is missing entirely the app falls back to an inline SVG mark.

## Architecture

```
src/
  main.jsx                    Entry point (loads leaflet + global CSS)
  App.jsx                     Shell state, wrapped in <VehiclesProvider>
  constants/
    config.js                 Nav items, map defaults, tile URL, demo geometry
  styles/
    global.css                Design tokens (CSS variables) + all component styles
  state/
    VehiclesContext.jsx       Client-side vehicle store (context + reducer)
  vehicles/
    registry.jsx              Vehicle type registry — add new types here
  tour/
    steps.js                  Walkthrough step definitions (edit copy here)
  hooks/
    useClipboard.js           Copy-to-clipboard with "copied" feedback
    useMapEvents.js           Cursor tracking, map click, dynamic scale bar
  components/
    TopBar.jsx                Header: logo, live counts, Play, view toggle, avatar
    Logo.jsx                  havoc.png with SVG fallback
    Sidebar.jsx               Icon rail (Sectors ... Terminals) + collapse
    SidePanel.jsx             Panel shell; delegates bodies via PANEL_COMPONENTS
    tour/
      Tour.jsx                Spotlight overlay + tooltip card + navigation
    panels/
      PanelSearch.jsx         Shared search bar
      VehiclesPanel.jsx       Vehicle list, create form, placement flow
    map/
      MapView.jsx             Owns the Leaflet map, placement clicks, focus/fly-to
      VehicleMarkers.jsx      Zoom-true markers with selection brackets
      VehicleDetailCard.jsx   Top-left card for the selected vehicle
      CoordinatePopup.jsx     Bottom-center card shown on empty-map click
      MapControls.jsx         Bottom-right round buttons + zoom
      MapStatusBar.jsx        Bottom-left cursor coords + scale bar
```

Design decisions:

- **State lives where it's used.** The app shell (`App.jsx`) only knows
  about panel/sidebar/view-mode state. Everything map-related (click
  popup, cursor, scale) is owned by `MapView` so the map subtree can
  evolve independently.
- **Overlays are siblings of the map, not children.** The coordinate
  popup, controls, and status bar render next to `MapContainer` inside
  `.map-wrap` and talk to Leaflet through the map instance ref. This
  avoids Leaflet's event-propagation quirks with in-map DOM.
- **Config over hardcoding.** Nav sections, tile source, and demo
  geometry (sector polygon, unit position) live in `constants/config.js`
  so wiring in real data later only touches one file.
- **Tokens in CSS variables.** Colors, surfaces, and the mono font stack
  are defined once in `:root`.

## Map

- Basemap: Esri World Imagery (free satellite tiles).
- Scroll wheel / trackpad pinch zoom, drag pan, and double-click zoom
  are enabled via Leaflet defaults; the − / + buttons and the crosshair
  (reset view) button drive the same map instance.
- Clicking the map drops a white point marker and opens the coordinate
  card; the copy button copies `lat, lng` to the clipboard.
- The scale bar recomputes on zoom/pan and snaps to round mileage.



## Walkthrough

A "C2 at-a-Glance" guided tour opens on every page load — the demo's
state (fleet included) resets on refresh, so the walkthrough does too.
It can be skipped with Esc or the X, and replayed any time via the ?
button in the top bar. If you'd rather show it only once per browser,
gate the initial `tourOpen` state in `App.jsx` behind a localStorage
flag.

- Steps live in `src/tour/steps.js` — title/eyebrow/body copy, which
  element to spotlight, and tooltip placement. Adding or editing a step
  is config-only.
- The overlay finds targets by `data-tour="..."` attributes (currently
  on the sidebar, top banner, map, and bottom-right controls), dims the
  rest of the screen, and animates the spotlight between steps.
- Keyboard: arrow keys navigate, Esc skips. Reduced-motion users get
  no spotlight animation.
- The final step's CTA ("Create a Vehicle") closes the tour and opens
  the Vehicles pane so first-time visitors land directly in the create
  flow.

## Vehicles

Everything is client-side — this is a public interactive demo, so each
visitor gets their own in-memory fleet stored in the page (no backend,
resets on refresh).

- **Create flow:** Vehicles panel → Create Vehicle → name + type →
  Place on Map → click the map to spawn it (Esc cancels).
- **Types are modular:** `src/vehicles/registry.jsx` defines each type
  (glyph, physical length, voltage, defaults). Adding a third vehicle
  is one new entry — the form, markers, sizing, and detail card all
  read from the registry.
- **Realistic sizing:** marker size = the vehicle's real length
  converted to pixels at the current zoom (web-mercator ground
  resolution), clamped to a per-type min/max so drones read smaller
  than boats and both stay visible when zoomed out.
- **Selection:** clicking a marker (or a panel row, which also flies to
  it) shows teal corner brackets + name label on the map and the detail
  card (name, team, mode, speed/battery/voltage, locate, kebab menu
  with delete).
- The top-bar `N VEHICLES` count is live.

## Next steps you might wire in

- Real GeoJSON layers (e.g. the cyan marsh/coastline overlay) via
  react-leaflet's `<GeoJSON>` in `MapView`.
- Teams: register a `TeamsPanel` in `SidePanel.PANEL_COMPONENTS` and a
  `TeamsContext` mirroring the vehicles store, then wire the "Assign to
  team" button on the detail card.
- Persistence: if you want fleets to survive refresh, serialize the
  vehicles array to `localStorage` inside the reducer — the state shape
  is already plain JSON.

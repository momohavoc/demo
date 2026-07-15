/**
 * Guided walkthrough steps ("C2 at-a-Glance").
 *
 * Each step spotlights the element carrying the matching
 * data-tour="<target>" attribute. Steps without a target render as a
 * centered modal. Adding a step here is all that's needed — the
 * overlay handles measuring, spotlighting, and navigation.
 */
export const TOUR_STEPS = [
  {
    id: "welcome",
    placement: "center",
    title: "Welcome to Havoc Control",
    body: "The command interface for your multi-domain, heterogeneous asset fleet. Before you dive in, here's what you're looking at.",
  },
  {
    id: "left-toolbar",
    target: "left-toolbar",
    placement: "right",
    eyebrow: "LEFT TOOLBAR",
    pill: "navy",
    body: "Your main navigation. Icons for Sectors, Teams, Vehicles, Tracks, Markers, Zones, and Terminals. Click any icon to open that pane.",
  },
  {
    id: "top-banner",
    target: "top-banner",
    placement: "bottom",
    eyebrow: "TOP BANNER",
    pill: "teal",
    body: "Shows your active Sector name, how many Teams are loaded, and how many Vehicles are in that sector.",
  },
  {
    id: "chart",
    target: "chart",
    placement: "center",
    eyebrow: "CHART (CENTER)",
    pill: "navy",
    body: "Your live map. Vehicle icons move in real time. Click anywhere on the chart to place points, draw zones, or open a context menu.",
  },
  {
    id: "bottom-right",
    target: "bottom-right",
    placement: "above-right",
    eyebrow: "BOTTOM-RIGHT TOOLBAR",
    pill: "teal",
    body: "Measurement ruler, chart layers toggle (show/hide vehicles, zones, markers), and zoom/orientation controls.",
  },
  {
    id: "ready",
    placement: "center",
    title: "Ready? Let's set up your first mission.",
    body: "Open the Vehicles pane and spawn your first boat or drone — we'll drop you right there.",
    action: { label: "Create a Vehicle" },
  },
];

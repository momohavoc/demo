import { createContext, useContext, useMemo, useReducer } from "react";
import { buildVehicle } from "../vehicles/registry.jsx";

/**
 * All vehicle state lives client-side, in the page. This is a public
 * interactive demo, so there is no backend: each visitor gets their
 * own in-memory fleet that resets on refresh.
 */
const VehiclesContext = createContext(null);

const initialState = {
  vehicles: [],
  selectedId: null,
  placement: null, // { name, typeId } while waiting for a map click
  focusRequest: null, // { id, ts } — asks the map to fly to a vehicle
};

function reducer(state, action) {
  switch (action.type) {
    case "start-placement":
      return { ...state, placement: action.draft, selectedId: null };

    case "cancel-placement":
      return { ...state, placement: null };

    case "place-vehicle": {
      if (!state.placement) return state;
      const vehicle = buildVehicle(state.placement, action.position, state.vehicles);
      return {
        ...state,
        vehicles: [...state.vehicles, vehicle],
        placement: null,
        selectedId: vehicle.id,
      };
    }

    case "select":
      return {
        ...state,
        selectedId: action.id,
        focusRequest: action.focus
          ? { id: action.id, ts: Date.now() }
          : state.focusRequest,
      };

    case "deselect":
      return { ...state, selectedId: null };

    case "delete":
      return {
        ...state,
        vehicles: state.vehicles.filter((v) => v.id !== action.id),
        selectedId: state.selectedId === action.id ? null : state.selectedId,
      };

    default:
      return state;
  }
}

export function VehiclesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ ...state, dispatch }), [state]);
  return (
    <VehiclesContext.Provider value={value}>
      {children}
    </VehiclesContext.Provider>
  );
}

export function useVehicles() {
  const ctx = useContext(VehiclesContext);
  if (!ctx) throw new Error("useVehicles must be used inside <VehiclesProvider>");
  return ctx;
}

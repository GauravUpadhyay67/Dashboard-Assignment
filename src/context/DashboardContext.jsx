import React, { createContext, useContext, useReducer, useEffect } from "react";

const DashboardStateContext = createContext();
const DashboardDispatchContext = createContext();

// Empty initial state
const initialData = {
  "CSPM Executive Dashboard": [],
  "CWPP Dashboard": [],
  "Registry Scan": [],
};

// Reducer
function dashboardReducer(state, action) {
  switch (action.type) {
    case "ADD_WIDGET":
      return {
        ...state,
        [action.payload.category]: [
          ...state[action.payload.category],
          action.payload.widget,
        ],
      };
    case "REMOVE_WIDGET":
      return {
        ...state,
        [action.payload.category]: state[action.payload.category].filter(
          (w) => w.id !== action.payload.id
        ),
      };
    default:
      return state;
  }
}

// Provider
export function DashboardProvider({ children }) {
  const savedState = JSON.parse(localStorage.getItem("dashboardState"));
  const [state, dispatch] = useReducer(
    dashboardReducer,
    savedState || initialData
  );

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("dashboardState", JSON.stringify(state));
  }, [state]);

  return (
    <DashboardStateContext.Provider value={state}>
      <DashboardDispatchContext.Provider value={dispatch}>
        {children}
      </DashboardDispatchContext.Provider>
    </DashboardStateContext.Provider>
  );
}

// Custom hooks
export function useDashboardState() {
  return useContext(DashboardStateContext);
}
export function useDashboardDispatch() {
  return useContext(DashboardDispatchContext);
}

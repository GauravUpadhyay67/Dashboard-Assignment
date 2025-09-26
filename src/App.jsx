import React from "react";
import Dashboard from "./components/Dashboard.jsx";
import { DashboardProvider } from "./context/DashboardContext.jsx";

function App() {
  return (
    <DashboardProvider>
      <div className="bg-gray-100 min-h-screen">
        <Dashboard />
      </div>
    </DashboardProvider>
  );
}

export default App;

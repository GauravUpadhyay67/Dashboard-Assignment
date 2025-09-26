import React, { useState, useMemo } from "react";
import { useDashboardState, useDashboardDispatch } from "../context/DashboardContext.jsx";
import AddWidgetModal from "./AddWidgetModal.jsx";
import CategoryManagerModal from "./CategoryManagerModal.jsx";
import Widget from "./Widget.jsx";

export default function Dashboard() {
  const state = useDashboardState();
  const dispatch = useDashboardDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [query, setQuery] = useState("");
  const [categoryManagerOpen, setCategoryManagerOpen] = useState(false);

  // Open Add Widget modal
  function openAdd(category) {
    setActiveCategory(category);
    setModalOpen(true);
  }

  // Add new widget
  function onConfirmAdd(category, widgets) {
    widgets.forEach((widget) => {
      dispatch({ type: "ADD_WIDGET", payload: { category, widget } });
    });
    setModalOpen(false);
  }

  // Remove widget
  function onRemoveWidget(category, id) {
    dispatch({ type: "REMOVE_WIDGET", payload: { category, id } });
  }

  // Filter widgets based on search query
  const filteredState = useMemo(() => {
    if (!query.trim()) return state;
    const q = query.toLowerCase();
    const out = {};
    Object.keys(state).forEach((cat) => {
      out[cat] = state[cat].filter((w) =>
        (w.name + " " + w.text).toLowerCase().includes(q)
      );
    });
    return out;
  }, [state, query]);

  return (
    <div>
      {/* Navbar */}
      <div className="w-full bg-white shadow-md py-4">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold">CNAPP Dashboard</h2>
          <div className="flex gap-3 items-center">
            <input
              className="w-72 sm:w-80 p-2 border border-gray-300 rounded-lg"
              placeholder="Search widgets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              onClick={() => setCategoryManagerOpen(true)}
            >
              Manage Widgets
            </button>
          </div>
        </div>
      </div>

      {/* Main dashboard content */}
      <div className="max-w-[1400px] mx-auto px-6 py-8 space-y-8">
        {Object.keys(filteredState).map((cat) => (
          <div key={cat}>
            <h3 className="text-xl font-semibold mb-3">{cat}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredState[cat].map((w) => (
                <Widget
                  key={w.id}
                  widget={w}
                  onRemove={() => onRemoveWidget(cat, w.id)}
                />
              ))}

              {/* Add Widget button */}
              <button
                onClick={() => openAdd(cat)}
                className="flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg h-48 sm:h-56 text-gray-500 hover:bg-gray-100"
              >
                + Add Widget
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      <AddWidgetModal
        visible={modalOpen}
        onClose={() => setModalOpen(false)}
        category={activeCategory}
        onConfirm={onConfirmAdd}
      />
      <CategoryManagerModal
        visible={categoryManagerOpen}
        onClose={() => setCategoryManagerOpen(false)}
        state={state}
        dispatch={dispatch}
      />
    </div>
  );
}

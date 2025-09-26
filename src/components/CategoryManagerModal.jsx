import React, { useState } from "react";

export default function CategoryManagerModal({ visible, onClose, state, dispatch }) {
  const [selectedWidgets, setSelectedWidgets] = useState({});

  if (!visible) return null;

  function handleToggle(cat, widgetId) {
    setSelectedWidgets((prev) => ({
      ...prev,
      [cat]: {
        ...prev[cat],
        [widgetId]: !prev[cat]?.[widgetId],
      },
    }));
  }

  function handleRemove() {
    Object.keys(selectedWidgets).forEach((cat) => {
      Object.keys(selectedWidgets[cat]).forEach((id) => {
        if (selectedWidgets[cat][id]) {
          dispatch({ type: "REMOVE_WIDGET", payload: { category: cat, id: Number(id) } });
        }
      });
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Manage Widgets</h2>

        {Object.keys(state).map((cat) => (
          <div key={cat} className="mb-4">
            <h3 className="font-bold mb-2">{cat}</h3>
            {state[cat].map((w) => (
              <label key={w.id} className="flex items-center gap-2 mb-1">
                <input
                  type="checkbox"
                  checked={selectedWidgets[cat]?.[w.id] || false}
                  onChange={() => handleToggle(cat, w.id)}
                />
                <span>{w.name}</span>
              </label>
            ))}
          </div>
        ))}

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleRemove}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Remove Selected
          </button>
        </div>
      </div>
    </div>
  );
}

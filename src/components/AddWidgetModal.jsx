import React, { useState } from "react";

export default function AddWidgetModal({ visible, onClose, category, onConfirm }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(category);

  if (!visible) return null;

  const categories = ["CSPM Executive Dashboard", "CWPP Dashboard", "Registry Scan"];

  function handleSubmit(e) {
    e.preventDefault();

    const finalCategory = selectedCategory || category;
    if (!finalCategory || !name.trim() || !text.trim()) return;

    const newWidget = {
      id: Date.now(),
      name,
      text,
    };

    onConfirm(finalCategory, [newWidget]);

    setName("");
    setText("");
    setSelectedCategory(null);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-semibold mb-4">Add Widget</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category Dropdown */}
          {!category && (
            <div>
              <label className="block text-sm font-medium mb-1">Select Category</label>
              <select
                value={selectedCategory || ""}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2"
                required
              >
                <option value="">-- Select a Category --</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Widget Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Widget Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2"
              placeholder="Enter widget name"
              required
            />
          </div>

          {/* Widget Text */}
          <div>
            <label className="block text-sm font-medium mb-1">Widget Text</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2"
              placeholder="Enter widget description"
              rows="3"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

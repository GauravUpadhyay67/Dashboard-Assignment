import React from "react";

export default function Widget({ widget, onRemove }) {
  return (
    <div className="relative flex flex-col h-56 p-4 bg-white rounded-lg shadow border">
      {/* Widget name */}
      <h4 className="font-bold text-lg absolute top-2 left-3">{widget.name}</h4>

      {/* Widget content */}
      <div className="flex-1 flex items-center justify-center text-center px-2">
        <p className="text-sm text-gray-600">{widget.text}</p>
      </div>

      {/* Remove button */}
      <button
        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
        onClick={onRemove}
        title="Remove Widget"
      >
        ✕
      </button>
    </div>
  );
}

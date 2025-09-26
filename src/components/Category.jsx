import React from "react";
import Widget from "./Widget.jsx";

export default function Category({ name, widgets, onAddClick, onRemoveWidget }) {
  const slots = [0, 1, 2];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {slots.map((i) => {
        const widget = widgets[i];
        return (
          <div key={i} className="h-56">
            {widget ? (
              <Widget
                widget={widget}
                category={name}
                onRemove={() => onRemoveWidget(name, widget.id)}
              />
            ) : (
              <button
                className="w-full h-full flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:bg-gray-100"
                onClick={() => onAddClick(name)}
              >
                + Add Widget
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

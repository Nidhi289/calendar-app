import React from "react";

export default function CalendarHeader({ currentMonth, onPrev, onNext }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <button
        onClick={onPrev}
        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
      >
        Prev
      </button>
      <h2 className="text-xl font-semibold text-gray-700">{currentMonth}</h2>
      <button
        onClick={onNext}
        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
      >
        Next
      </button>
    </div>
  );
}

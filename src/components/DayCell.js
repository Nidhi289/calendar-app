import React from "react";

export default function DayCell({ day, events, isToday }) {
  return (
    <div
      className={`border h-24 p-1 rounded relative ${
        isToday ? "bg-blue-100 border-blue-400" : ""
      }`}
    >
      <div className="text-sm font-semibold">{day.date()}</div>
      <div className="mt-1 space-y-1">
        {events.map((event, idx) => (
          <div
            key={idx}
            className="text-xs rounded px-1 py-0.5 text-white"
            style={{ backgroundColor: event.color }}
          >
            {event.title}
          </div>
        ))}
      </div>
    </div>
  );
}

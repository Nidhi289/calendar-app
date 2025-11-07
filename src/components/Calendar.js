import React, { useState } from "react";
import dayjs from "dayjs";
import eventsData from "../data/events.json";
import CalendarHeader from "./CalendarHeader";
import DayCell from "./DayCell";

export default function Calendar() {
  const [month, setMonth] = useState(dayjs());

  const startOfMonth = month.startOf("month");
  const endOfMonth = month.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");

  const days = [];
  let date = startDate;
  while (date.isBefore(endDate) || date.isSame(endDate, "day")) {
    days.push(date);
    date = date.add(1, "day");
  }

  const handlePrev = () => setMonth(month.subtract(1, "month"));
  const handleNext = () => setMonth(month.add(1, "month"));

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <CalendarHeader
        currentMonth={month.format("MMMM YYYY")}
        onPrev={handlePrev}
        onNext={handleNext}
      />

      <div className="grid grid-cols-7 text-center font-medium text-gray-600 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, i) => {
          const dayEvents = eventsData.filter(
            (e) => e.date === day.format("YYYY-MM-DD")
          );
          const isToday = day.isSame(dayjs(), "day");
          return (
            <DayCell key={i} day={day} events={dayEvents} isToday={isToday} />
          );
        })}
      </div>
    </div>
  );
}

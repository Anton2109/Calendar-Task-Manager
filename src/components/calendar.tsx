import { useState } from "react";
import { addMonths, subMonths, format } from "date-fns";
import { ru } from "date-fns/locale";
import { getMonthGrid } from "../utils/calendar";
import '../styles/calendar.css';
import type { Task } from "../interfaces/taskType";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

interface CalendarProps {
  selectedKey: string;
  onSelect: (key: string) => void;
  tasks: Task[];
}

export default function Calendar({ selectedKey, onSelect }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const days = getMonthGrid(currentMonth);

  return (
    <div className="calendar">
      <header>
        <button onClick={() => setCurrentMonth((m) => subMonths(m, 1))}>
          ←
        </button>
        <h2>{format(currentMonth, "LLLL yyyy", { locale: ru })}</h2>
        <button onClick={() => setCurrentMonth((m) => addMonths(m, 1))}>
          →
        </button>
      </header>

      <div className="weekdays">
        {WEEKDAYS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid">
        {days.map((day) => (
          <button
            key={day.key}
            className={[
              "day-cell",
              !day.isCurrentMonth && "dimmed",
              day.key === selectedKey && "selected",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onSelect(day.key)}
          >
            <span className="day-number">{day.date.getDate()}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

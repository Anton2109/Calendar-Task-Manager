import { format, setMonth, startOfYear } from "date-fns";
import { ru } from "date-fns/locale";
import { getMonthGrid } from "../utils/calendar";
import '../styles/yearView.css';

const WEEKDAYS = ["П", "В", "С", "Ч", "П", "С", "В"];

interface YearViewProps {
  year: number;
  selectedKey: string;
  onSelect: (key: string) => void;
}

export default function YearView({
  year,
  selectedKey,
  onSelect,
}: YearViewProps) {
  const months = Array.from({ length: 12 }, (_, i) =>
    setMonth(startOfYear(new Date(year, 0, 1)), i),
  );

  return (
    <div className="year-view">
      {months.map((month) => (
        <div key={format(month, "yyyy-MM")} className="mini-month">
          <h4>{format(month, "LLLL", { locale: ru })}</h4>
          <div className="mini-grid">
            {WEEKDAYS.map((d, i) => (
              <span key={i} className="mini-wd">
                {d}
              </span>
            ))}
            {getMonthGrid(month).map((day) => (
              <button
                key={day.key}
                className={[
                  "mini-day",
                  !day.isCurrentMonth && "dimmed",
                  day.key === selectedKey && "selected",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onSelect(day.key)}
              >
                {day.date.getDate()}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

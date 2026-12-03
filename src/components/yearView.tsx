import { getMonthGrid } from "../utils/calendar";
import "../styles/YearView.css";

const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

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
  return (
    <div className="year-view">
      {Array.from({ length: 12 }, (_, i) => i).map((monthIndex) => {
        const monthDate = new Date(year, monthIndex, 1);
        const days = getMonthGrid(monthDate);

        return (
          <div key={monthIndex} className="mini-month">
            <h4>{MONTH_NAMES[monthIndex]}</h4>
            <div className="mini-grid">
              {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((wd) => (
                <div key={wd} className="mini-wd">
                  {wd}
                </div>
              ))}
              {days.map((day) => {
                const isSelected = day.key === selectedKey;
                return (
                  <button
                    key={day.key}
                    className={[
                      "mini-day",
                      !day.isCurrentMonth && "dimmed",
                      isSelected && "selected",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => onSelect(day.key)}
                    aria-label={day.key}
                  >
                    {day.date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

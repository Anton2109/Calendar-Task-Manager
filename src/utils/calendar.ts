import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  format,
} from "date-fns";
import { ru } from "date-fns/locale";

export interface CalendarDay {
  date: Date;
  key: string;
  isCurrentMonth: boolean;
}

export function getMonthGrid(monthDate: Date): CalendarDay[] {
  const start = startOfWeek(startOfMonth(monthDate), { locale: ru });
  const end = endOfWeek(endOfMonth(monthDate), { locale: ru });

  return eachDayOfInterval({ start, end }).map((date) => ({
    date,
    key: format(date, "yyyy-MM-dd"),
    isCurrentMonth: isSameMonth(date, monthDate),
  }));
}

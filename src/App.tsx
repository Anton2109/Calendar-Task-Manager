import { useState } from "react";
import { format, addYears } from "date-fns";
import Calendar from "./components/Calendar";
import YearView from "./components/YearView";
import TaskPanel from "./components/TaskPanel";
import { useTasks } from "./hooks/useTasks";
import "./styles/App.css";

type View = "month" | "year";

export default function App() {
  const [view, setView] = useState<View>("month");
  const [selectedKey, setSelectedKey] = useState(
    format(new Date(), "yyyy-MM-dd"),
  );
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);

  const { tasks, addTask, toggleTask, removeTask } = useTasks();
  const dayTasks = tasks.filter((t) => t.date === selectedKey);
  const year = Number(selectedKey.slice(0, 4));

  return (
    <div className="app">
      <header className="app-header">
        <div className="view-switch">
          <button
            className={view === "month" ? "active" : ""}
            onClick={() => setView("month")}
          >
            Месяц
          </button>
          <button
            className={view === "year" ? "active" : ""}
            onClick={() => setView("year")}
          >
            Год
          </button>
        </div>

        {view === "year" && (
          <div className="year-nav">
            <button
              onClick={() =>
                setSelectedKey(
                  format(addYears(new Date(year, 0, 1), -1), "yyyy-MM-dd"),
                )
              }
            >
              ←
            </button>
            <h2>{year}</h2>
            <button
              onClick={() =>
                setSelectedKey(
                  format(addYears(new Date(year, 0, 1), 1), "yyyy-MM-dd"),
                )
              }
            >
              →
            </button>
          </div>
        )}
      </header>

      <main className="view-container">
        {view === "month" ? (
          <Calendar
            selectedKey={selectedKey}
            onSelect={setSelectedKey}
            tasks={tasks}
          />
        ) : (
          <YearView
            year={year}
            selectedKey={selectedKey}
            onSelect={setSelectedKey}
          />
        )}

        <TaskPanel
          date={selectedKey}
          tasks={dayTasks}
          onAdd={addTask}
          onToggle={toggleTask}
          onRemove={removeTask}
          isCollapsed={isPanelCollapsed}
          onToggleCollapse={() => setIsPanelCollapsed((prev) => !prev)}
        />
      </main>
    </div>
  );
}

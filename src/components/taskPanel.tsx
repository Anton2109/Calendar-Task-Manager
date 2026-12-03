import { useState, type FormEvent } from "react";
import type { Task } from "../interfaces/taskType";
import "../styles/TaskPanel.css";

interface TaskPanelProps {
  date: string;
  tasks: Task[];
  onAdd: (title: string, date: string) => void;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function TaskPanel({
  date,
  tasks,
  onAdd,
  onToggle,
  onRemove,
  isCollapsed,
  onToggleCollapse,
}: TaskPanelProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), date);
    setTitle("");
  };

  return (
    <aside className={`task-panel ${isCollapsed ? "collapsed" : ""}`}>
      <div className="panel-rail">
        <button
          className="toggle-btn"
          onClick={onToggleCollapse}
          aria-label={
            isCollapsed
              ? "Развернуть панель заметок"
              : "Свернуть панель заметок"
          }
        >
          {isCollapsed ? "◀" : "▶"}
        </button>
        {tasks.length > 0 && (
          <span className="rail-count" title={`${tasks.length} заметок`}>
            {tasks.length}
          </span>
        )}
      </div>

      <div className="panel-body">
        <header className="task-panel-header">
          <h3>ЗАМЕТКИ</h3>
        </header>

        <div className="task-panel-content">
          <div className="task-date">{date}</div>

          <form onSubmit={handleSubmit} className="task-form">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Новая заметка…"
            />
            <button type="submit" className="add-btn">
              +
            </button>
          </form>

          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className={task.done ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => onToggle(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                <button
                  className="remove-btn"
                  onClick={() => onRemove(task.id)}
                  aria-label="Удалить"
                >
                  ×
                </button>
              </li>
            ))}
            {tasks.length === 0 && (
              <li className="empty">Нет записей на эту дату</li>
            )}
          </ul>
        </div>
      </div>
    </aside>
  );
}

import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(darkMode));
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const addTask = () => {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setPriority("Medium");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((task) => {
        if (filter === "Completed") return task.completed;
        if (filter === "Pending") return !task.completed;
        return true;
      });
  }, [tasks, search, filter]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.filter((task) => !task.completed).length;

  const getPriorityClass = (level) => {
    if (level === "High") return "priority high";
    if (level === "Medium") return "priority medium";
    return "priority low";
  };

  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <div>
            <h1>Smart Task Manager</h1>
            <p>Organize tasks with priority, search, filter, and theme toggle.</p>
          </div>

          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="stats">
          <div className="stat-card">
            <span>Total</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>

        <div className="panel">
          <div className="input-row">
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />

            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <button className="add-btn" onClick={addTask}>
              + Add Task
            </button>
          </div>

          <div className="input-row second-row">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filter-group">
              <button
                className={filter === "All" ? "filter-btn active" : "filter-btn"}
                onClick={() => setFilter("All")}
              >
                All
              </button>
              <button
                className={filter === "Completed" ? "filter-btn active" : "filter-btn"}
                onClick={() => setFilter("Completed")}
              >
                Completed
              </button>
              <button
                className={filter === "Pending" ? "filter-btn active" : "filter-btn"}
                onClick={() => setFilter("Pending")}
              >
                Pending
              </button>
            </div>
          </div>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks found</h3>
              <p>Add a task or change the search/filter options.</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div className={`task-card ${task.completed ? "done" : ""}`} key={task.id}>
                <div className="task-left">
                  <label className="check-wrap">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className="check-custom"></span>
                  </label>

                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <div className="task-meta">
                      <span className={getPriorityClass(task.priority)}>
                        {task.priority}
                      </span>
                      <span className={task.completed ? "status completed" : "status pending"}>
                        {task.completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>

                <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
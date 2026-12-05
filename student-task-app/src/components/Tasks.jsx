import { useState, useEffect } from "react";

const emptyTask = { title: "", description: "", status: "Pending", dueDate: "" };

function Tasks({ user }) {
  const [allTasks, setAllTasks] = useState(() =>
    JSON.parse(localStorage.getItem("tasks") || "[]")
  );
  const [form, setForm] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(allTasks));
  }, [allTasks]);

  // each user can see only their own tasks
  const myTasks = allTasks.filter((t) => t.owner === user);
  const shown =
    filter === "All" ? myTasks : myTasks.filter((t) => t.status === filter);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim() === "") {
      setError("Task title is required");
      return;
    }
    setError("");

    if (editingId) {
      setAllTasks(
        allTasks.map((t) => (t.id === editingId ? { ...t, ...form } : t))
      );
      setEditingId(null);
    } else {
      setAllTasks([...allTasks, { ...form, id: Date.now(), owner: user }]);
    }
    setForm(emptyTask);
  };

  const editTask = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate,
    });
    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteTask = (id) => {
    if (window.confirm("Delete this task?")) {
      setAllTasks(allTasks.filter((t) => t.id !== id));
    }
  };

  const changeStatus = (id, status) => {
    setAllTasks(allTasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  return (
    <div>
      <form className="card" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Task" : "Add New Task"}</h3>

        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} />
        {error && <p className="error">{error}</p>}

        <label>Description</label>
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
        />

        <div className="form-grid">
          <div>
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
          <div>
            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="btn-row">
          <button className="btn" type="submit">
            {editingId ? "Update Task" : "Add Task"}
          </button>
          {editingId && (
            <button
              className="btn gray"
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyTask);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <div className="list-header">
          <h3>My Tasks ({shown.length})</h3>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        {shown.length === 0 ? (
          <p className="empty">No tasks yet</p>
        ) : (
          <div className="task-list">
            {shown.map((t) => (
              <div className="task" key={t.id}>
                <div className="task-top">
                  <h4>{t.title}</h4>
                  <span
                    className={
                      "badge " + t.status.toLowerCase().replace(" ", "-")
                    }
                  >
                    {t.status}
                  </span>
                </div>
                {t.description && <p>{t.description}</p>}
                {t.dueDate && <small>Due: {t.dueDate}</small>}

                <div className="btn-row">
                  <select
                    value={t.status}
                    onChange={(e) => changeStatus(t.id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <button className="btn small" onClick={() => editTask(t)}>
                    Edit
                  </button>
                  <button
                    className="btn small danger"
                    onClick={() => deleteTask(t.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Tasks;

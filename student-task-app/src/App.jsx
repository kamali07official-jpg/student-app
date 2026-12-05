import { useState } from "react";
import Login from "./components/Login";
import Students from "./components/Students";
import Tasks from "./components/Tasks";

function App() {
  const [user, setUser] = useState(
    () => localStorage.getItem("currentUser") || ""
  );
  const [tab, setTab] = useState("students");

  const handleLogin = (username) => {
    localStorage.setItem("currentUser", username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser("");
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2>Student & Task Manager</h2>
        <div className="nav-right">
          <span>Hi, {user}</span>
          <button className="btn small danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="tabs">
        <button
          className={tab === "students" ? "tab active" : "tab"}
          onClick={() => setTab("students")}
        >
          Students
        </button>
        <button
          className={tab === "tasks" ? "tab active" : "tab"}
          onClick={() => setTab("tasks")}
        >
          Tasks
        </button>
      </div>

      <main className="content">
        {tab === "students" ? <Students /> : <Tasks user={user} />}
      </main>
    </div>
  );
}

export default App;

import { useState } from "react";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const getUsers = () => JSON.parse(localStorage.getItem("users") || "[]");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (username.trim().length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    const users = getUsers();

    if (isRegister) {
      if (users.find((u) => u.username === username)) {
        setError("Username already exists");
        return;
      }
      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));
      onLogin(username);
    } else {
      const found = users.find(
        (u) => u.username === username && u.password === password
      );
      if (!found) {
        setError("Invalid username or password");
        return;
      }
      onLogin(username);
    }
  };

  return (
    <div className="login-page">
      <form className="card login-card" onSubmit={handleSubmit}>
        <h2>{isRegister ? "Create Account" : "Login"}</h2>

        <label>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit">
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="switch-text">
          {isRegister ? "Already have an account?" : "New user?"}{" "}
          <span
            className="link"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import warehouse from "../assets/warehouse.jpg";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState("Admin");

  const users = [
    {
      username: "Admin",
      password: "admin@123",
      role: "Admin"
    },
    {
      username: "Manager",
      password: "manager@123",
      role: "Manager"
    },
    {
      username: "Employee",
      password: "employee@123",
      role: "Employee"
    }
  ];

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (!user) {
      setError("Invalid Username, Password or Role");
      return;
    }

    setError("");

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", user.username);
    localStorage.setItem("role", user.role);

    if (user.role === "Admin") {
      navigate("/admin");
    }

    if (user.role === "Manager") {
      navigate("/manager");
    }

    if (user.role === "Employee") {
      navigate("/employee");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div
      className="container"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.55),
          rgba(0,0,0,0.55)
        ), url(${warehouse})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand-header">
          <img
            src="/logo.svg"
            alt="Click2Cart Logo"
            className="company-logo"
          />

          <div>
            <h1 className="company-name">Click2Cart</h1>

            <p className="system-name">
              Warehouse Management System
            </p>
          </div>
        </div>

        <input
          type="text"
          placeholder="👤 Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="🔒 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            Show Password
          </label>

          <a href="#">Forgot Password?</a>
        </div>

        <div className="role-selector">
          <button
            type="button"
            className={role === "Admin" ? "role active" : "role"}
            onClick={() => setRole("Admin")}
          >
            👑 Admin
          </button>

          <button
            type="button"
            className={role === "Manager" ? "role active" : "role"}
            onClick={() => setRole("Manager")}
          >
            📋 Manager
          </button>

          <button
            type="button"
            className={role === "Employee" ? "role active" : "role"}
            onClick={() => setRole("Employee")}
          >
            👷 Employee
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
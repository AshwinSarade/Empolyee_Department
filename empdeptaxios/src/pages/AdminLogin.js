import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminService from "../service/AdminService";

const AdminLogin = ({ setIsAdminLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await AdminService.loginAdmin({ username, password });
      alert("Login successful!");
      setIsAdminLoggedIn(true);
      navigate("/home");
    } catch (err) {
      console.error(err);
      setError("Invalid username or password");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#000",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "#1c1c1c",
          border: "1px solid #333",
        }}
      >
        <h2 className="text-center text-info">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ backgroundColor: "#2a2a2a", color: "#fff", border: "1px solid #444" }}
            />
          </div>

          <div className="form-group mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ backgroundColor: "#2a2a2a", color: "#fff", border: "1px solid #444" }}
            />
          </div>

          <button type="submit" className="btn btn-info w-100">
            Login
          </button>

          {error && <p className="mt-3 text-danger text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;

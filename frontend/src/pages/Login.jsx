import React, { useState } from "react";
import "../styles/login.css";
import api from "../services/axiosConfig";


function Login({ onLogin, onSwitch }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }
    onLogin();
    return;

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        username,
        password,
      });

      const token = response.data.access_token;

      // ✅ store token
      localStorage.setItem("token", token);

      onLogin(); // update state + navigate
    } catch (error) {
      alert(
        error.response?.data?.message || "Invalid username or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-left">
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        <div className="login-right">
          <h1>Welcome !</h1>
          <h3>Don&apos;t have an account ?</h3>
          <button onClick={onSwitch}>Signup</button>
        </div>
      </div>
    </div>
  );
}

export default Login;